import * as admin from 'firebase-admin'

admin.initializeApp()

export * from './webhook/thirdweb'
export * from './dispatcher/index'
