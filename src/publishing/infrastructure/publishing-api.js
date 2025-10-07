import {BaseApi} from "../../shared/infrastructure/base-api.js";
import {BaseEndpoint} from "../../shared/infrastructure/base-endpoint.js";

const categoriesEndpoint = import.meta.env.VITE_CATEGORIES_ENDPOINT_PATH;
const tutorialEndpoint = import.meta.env.VITE_TUTORIALS_ENDPOINT_PATH;

export class PublishingApi  extends BaseApi{
    #categoriesEndpoint;
    #tutorialEndpoint;

    constructor() {
        super();
        this.#categoriesEndpoint = new BaseEndpoint(this, categoriesEndpoint);
        this.#tutorialEndpoint = new BaseEndpoint(this, tutorialEndpoint);
    }

    getCategories(){
        return this.#categoriesEndpoint.getAll();
    }
    getCategoryById(id){
        return this.#categoriesEndpoint.getById(id);
    }
    createCategory(resource){
        return this.#categoriesEndpoint.create(resource);
    }
    updateCategory(resource){
        return this.#categoriesEndpoint.update(resource.id , resource);
    }
    deleteCategory(id){
        return this.#categoriesEndpoint.delete(id);
    }

    getTutorials(){
        return this.#tutorialEndpoint.getAll();
    }
    getTutorialById(id){
        return this.#tutorialEndpoint.getById(id);
    }
    createTutorial(resource){
        return this.#tutorialEndpoint.create(resource);
    }
    updateTutorial(resource){
        return  this.#tutorialEndpoint.update(resource.id, resource);
    }
    deleteTutorial(id){
        return this.#tutorialEndpoint.delete(id);
    }

}