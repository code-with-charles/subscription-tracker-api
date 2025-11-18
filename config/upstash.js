import {QSTASH_URL,QSTASH_TOKEN} from "./env.js";
import {client as workflowClient} from '@upstash/workflow'

export const workflowClient= new WorkflowClient({
    baseurl:QSTASH_URL,
    token:QSTASH_TOKEN
})

