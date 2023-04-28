import queryString from "query-string"
import TextUtils from "./TextUtils"

export type IQueryParams = {
    page: number,
}

export default class QueryParamUtils {
    public static getQueryParams(urlSearchString: string|null|undefined): IQueryParams {
        let page = 0
        try {
            const parsedQs = queryString.parse(urlSearchString, {arrayFormat: 'index', parseNumbers: true})
            if(parsedQs) {
                // page
                let qPage = (parsedQs.page) ? parsedQs.page : 0
                if(isNaN(Number(qPage))) {
                    qPage = 0
                }
                page = Number(qPage)
                console.log('parsedQs =>'+parsedQs)
            }
        } catch (e: any) {
            
        }
        const queryParams = {
            page
        }

        console.log('urlSearchString =>'+urlSearchString)
        console.log('queryParams =>'+JSON.stringify(queryParams))
        console.log("+++++++++")
        return queryParams
    }

    public static getQueryString(newQueryParams: IQueryParams|null|undefined): string {
        if(!newQueryParams) return ''
        let newQS = queryString.stringify({page: newQueryParams.page}, {arrayFormat: 'index'});
        if(newQS && !TextUtils.isEmpty(newQS)) {
            newQS = '?'+newQS
        } else {
            newQS = ''
        }
        console.log('getQueryString :'+newQS)
        return newQS
    }
}