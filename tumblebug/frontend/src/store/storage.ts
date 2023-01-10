
import { defineStore } from 'pinia'
import axios from '../api/axiosConfig'

type RemoteStorage = {
    snippets: Array<object>,
}
export const useRemoteStorage = defineStore( 'remoteStorage',  {
    state: ():RemoteStorage => ({
        snippets: []
    }),

    actions:{
        /**
         * gets the list of code snippets by the current user
         */
        async getCodeSnippets(){
            const res = await axios.get(`v1/tumblebug/code_snippet/saved_list`, {
                responseType: "json"
              })
            this.snippets = res.data.resultSet;
            console.log(res)
        },

        async saveCodeSnippet(id:string){
            // const res = await axios.post(`v1/tumblebug/code_snippet/save`, {snippet_id: id})
            const res = await axios.get(`v1/tumblebug/code_snippet/save/${id}`) // !!DEV ONLY!! Method-Get is not allowed in production
            console.log(`save-code result= ${res}`)
        }
    }
})