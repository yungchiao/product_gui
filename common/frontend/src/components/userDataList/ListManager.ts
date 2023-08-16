class ListManager<T> {
  private _items: Array<T> | undefined = [];
  private _filterItems: Array<T> | undefined = [];
  private _sorters = new Map<string, Function>();

  constructor(items?: Array<T>) {
    this._items = items
    this._filterItems = items
  }

  public downloadItem(index: number) {
    console.log(`download index is: ${index}`)
    // do something
  }

  public copyItem(index: number) {
    console.log(`copyItem index is: ${index}`)
    // do something
  }

  public removeItemAt(index: number): void {
    console.log(`remove index is: ${index}`)
    // do something
    if (index >= 0 && index < this._items!.length) {
      this._items?.splice(index, 1)
    }
  }

  public getItemAt(index: number): T | null {
    return this._items?.[index] as T
  }

  public addSorter(name: string, sorter: Function) {
    this._sorters.set(name, sorter)
  }

  public sortBy(name: string, isAsc: boolean | undefined): void {
    isAsc ? this._ascendBy(name) : this._descendBy(name)
  }

  private _ascendBy(name: string): void {
    this._sort(name)
  }

  private _descendBy(name: string): void {
    this._sort(name)
    this.filterItems?.reverse()
  }

  private _sort(name: string): void {
    const sorter = this._sorters.get(name) as (a: T, b: T) => number
    this._filterItems = this._filterItems?.sort(sorter)
  }

  public get items(): Array<T> | undefined {
    return this._items
  }

  public set items(items: Array<T>) {
    this._items = items
  }

  public get filterItems(): Array<T> | undefined {
    return this._filterItems
  }

  public set filterItems(items: Array<T>) {
    this._filterItems = items
  }

  public get sorters(): Map<string, Function> {
    return this._sorters
  }
}

export default ListManager