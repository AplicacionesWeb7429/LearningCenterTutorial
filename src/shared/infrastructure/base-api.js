import axios from 'axios';
const platform = import.meta.env.VITE_LEARNING_PLATFORM_API_URL;

export class BaseApi{

    #http;

    constructor(){
        this.#http = axios.create({
            baseURL: platform
            }
        )
    }

    get http(){
        return this.#http;
    }
}