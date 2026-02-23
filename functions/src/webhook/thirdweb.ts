import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import { dispatchClaw } from '../dispatcher'

const db = admin.firestore()

interface AgentTaskRequestedEvent {
  clawId: string
  requester: string
  amount: string
  payload: string
  txHash: string
}

export const handleThirdwebWebhook = functions.https.onRequest(
  async (req, res) => {
    const signature = req.headers['x-thirdweb-signature']

    if (!signature) {
      res.status(401).send('Missing signature')
      return
    }

    const { event, data } = req.body

    if (event === 'AgentTaskRequested') {
      try {
        const taskData: AgentTaskRequestedEvent = {
          clawId: data.clawId,
          requester: data.requester,
          amount: data.amount,
          payload: data.payload,
          txHash: data.transactionHash,
        }

        const taskRef = await db.collection('tasks').add({
          ...taskData,
          status: 'pending',
          createdAt: admin.firestore.FieldValue.serverTimestamp(),
        })

        await dispatchClaw({
          taskId: taskRef.id,
          clawId: taskData.clawId,
          requester: taskData.requester,
          payload: taskData.payload,
        })

        res.status(200).json({ success: true, taskId: taskRef.id })
      } catch (error) {
        console.error('Error processing webhook:', error)
        res.status(500).send('Internal server error')
      }
    } else {
      res.status(200).send('Event not handled')
    }
  }
)
