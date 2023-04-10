class ItemManager<T extends { id: string }> {
  private _items: Array<T> | undefined = [];

  constructor(items?: Array<T>) {
    this._items = items;
  }

  public addItemAt(item: T, index: number = 0): void {
    this._items?.push(item)
  }

  public removeItemAt(index: number): void {
    if(index >= 0 && index < this._items!.length){
      this._items?.splice(index, 1)
    }
  }

  // 針對上傳既有檔案時, 替換物件內容時使用
  public updateItemAt(item: T, index: number): void {

  }

  public removeAllItem(): void {
    this._items = []
  }

  public getItemAt(index: number): T | null {
    return this._items?.[index] as T
  }

  public getItemById(id: string): T | null {
    return this._items?.find(item => item.id === id) as T
  }

  public get items(): Array<T> | undefined {
    return this._items
  }
}

export default ItemManager