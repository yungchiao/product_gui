import { thresholdScott } from "d3";

/**
 * 
 * ListCollection
 * ----
 * This object serves as a view of a list data structure.
 * Its controls a native array in JavaScript and provides
 * common features like sorting, filtering, and CRUD.
 * 
 * It means to be used in a DataGrid-like component. 
 * For now, the UserDataList will bind to this object to render.
 * 
 * 
 */
export class ListCollection<T>{


    private _raw: Array<T>
    private _listView: Array<T>
    private _sortFunc: ((a:T, b:T) => number) | null = null
    private _filterFunc: ((a:T) => boolean) | null = null

    /**
     *
     */
    constructor() {
        this._raw = this._listView = [];
    }


    public set raw(v: Array<T>) {
        if( v == null ) v = [];
        this._raw = v;
        this._listView = v;
    }

    /**
     * This is the original data source.
     * When the raw data is changed, the list view will be updated.
     */
    public get raw(): Array<T> {
        return this._raw;
    }


    public set listView(v: Array<T>) {
        if( v == null ) v = [];
        this._listView = v;
    }

    /**
     * This is the object to be bound by view component.
     * The sorting, filtering ... effects are applied on this object.
     * 
     */
    public get listView(): Array<T> {
        return this._listView;
    }

    public set sortFunc(func: ((a:T, b:T) => number) | null ) {
        this._sortFunc = func;
        this.refresh();
    }

    /**
     * The sorting function to apply on the list view.
     * For now, we only support one sorting logic at a time, no nested sortings.
     */
    public get sortFunc(): ((a:T, b:T) => number) | null {
        return this._sortFunc;
    }

    
    public set filterFunc(value: ((a:T) => boolean) | null) {
        this._filterFunc = value;
        this.refresh();
    }

    /**
     * The filtering function to apply on the list view.
     * For now, we only support one filtering logic.
     */
    public get filterFunc(): ((a:T) => boolean) | null {
        return this._filterFunc;
    }

    /**
     * Ensures the sorting and filtering effects are applied on the list view.
     * 
     */
    public refresh(): void {
        // the filter/concat will create a shallow copy of the array.
        if(!this._filterFunc){
            this._listView = this.raw.concat()
        }else{
            this._listView = this.raw.filter(this._filterFunc);
        }
        
        if(this._sortFunc){
            this._listView.sort(this._sortFunc)
        }
    }

    /**
     * Adds a new item to the list.
     * @param item The item to be added to the list.
     */
    public add(item: T): void {
        if(this.raw == this.listView){
            this.raw.push(item);
        }else{
            this.raw.push(item);
            this.listView.push(item);
        }
        
        this.refresh();
    }


    public remove(item: T): boolean{
        const index = this.raw.indexOf(item);
        if(index >= 0){
            this.raw.splice(index, 1);
            this.refresh();
            return true
        }
        return false;
    }

    /**
     * Removes the item from the list view.
     * This will also remove the item from the raw data source.
     * @param index the index of the item to be removed
     */
    public removeItemAt(index: number): boolean{
        if(index < 0 || index >= this.listView.length){
            throw new Error("Index out of range");
        }
        const item = this.getItemAt(index);
        if(!item) return false;
        const rawIndex = this.raw.indexOf(item);
        if(rawIndex >= 0){
            this.raw.splice(rawIndex, 1);
            this.refresh();
            return true;
        }

        return false;
    }

    /**
     * Gets the item at the index of list view.
     * 
     * This method is meant to be overridden by subclasses.
     * The derived class may implement a particular logic to find the item.
     * 
     * @param index the index of the item
     */
    public getItemAt(index: number): T | null {
        return this.listView[index];
    }

    /**
     * Gets the index of the item in the list view.
     * 
     * This method is meant to be overridden by subclasses.
     * The derived class may implement a particular logic to find the index of item.
     * 
     * @param item the item to be found
     */
    public getItemIndex(item: T): number{
        return this.listView.indexOf(item);
    }

    /**
     * Replaces the existed item with a new one by index of list view.
     * 
     * @param index the index of listView
     * @param item the item to be set
     */
    public setItemAt(index: number, item: T): void {
        if(index < 0 || index >= this.listView.length){
            throw new Error("Index out of range");
        }
        const target = this.getItemAt(index);
        if(!target) return;
        this.raw[this.raw.indexOf(target)] = item;
        this.refresh();
    }

    

    
}


