import { describe, expect, test } from '@jest/globals';
import { ListCollection } from './index';

describe('ListCollection: sorting and filtering', () => {
    test('constructor should create identifical initial empty array for raw and list-view', () => {
        const lc = new ListCollection();
        expect(lc.raw).toBe(lc.listView);
    });


    test('reset function to null should return shallow copy of the raw', ()=>{
        // Arrange
        // create a filter function for testing
        const lc = new ListCollection<number>();
        lc.raw = [1,2,3,4,5];
        // Act
        lc.filterFunc = (a: number) => a > 3;
        expect(lc.listView.length).toBe(2);
        lc.filterFunc = null;
        // Assert
        expect(lc.listView.length).toBe(5);
        

    });

    test("reset sort function should return the raw array", ()=>{
        // Arrange
        const lc = new ListCollection<number>();
        lc.raw = [1,2,3,4,5];
        lc.sortFunc = (a: number, b: number) => b-a; // to sort descending
        expect(lc.listView[0]).toBe(5);
        expect(lc.listView[1]).toBe(4);
        expect(lc.listView[2]).toBe(3);
        expect(lc.listView[3]).toBe(2);
        expect(lc.listView[4]).toBe(1);
        // Act
        lc.sortFunc = null;
        // Assert
        expect(lc.listView[0]).toBe(1);
        expect(lc.listView[1]).toBe(2);
        expect(lc.listView[2]).toBe(3);
        expect(lc.listView[3]).toBe(4);
        expect(lc.listView[4]).toBe(5);
        expect(lc.listView[5]).toBe(undefined);
    });

    test("apply filter and sort function should return the correct result", ()=>{
        // Arrange
        // create a filter function for testing
        // create a sort function for testing
        const lc = new ListCollection<number>();
        lc.raw = [1,2,3,4,5];
        
        // Act
        // apply filter and sort function
        lc.filterFunc = (a: number) => a > 3;
        lc.sortFunc = (a: number, b: number) => b-a; // to sort descending

        // Assert
        // ensure the result is correct
        expect(lc.listView[0]).toBe(5);
        expect(lc.listView[1]).toBe(4);
        expect(lc.listView[2]).toBe(undefined);
        expect(lc.listView[3]).toBe(undefined);
        expect(lc.listView[4]).toBe(undefined);

    });


    test("after sorting and filtering, reset the filter function should return sorted result", () => {
        // Arrange
        // create a filter function for testing
        // create a sort function for testing
        const lc = new ListCollection<number>();
        lc.raw = [1,2,3,4,5];
        // filter 
        lc.filterFunc = (a: number) => a > 3;
        // sort
        lc.sortFunc = (a: number, b: number) => b-a; // to sort descending

        // Act
        // reset the filter function ONLY.
        lc.filterFunc = null;
        // Assert
        // the listView should return the descending sorted result.
        expect(lc.listView[0]).toBe(5);
        expect(lc.listView[1]).toBe(4);
        expect(lc.listView[2]).toBe(3);
        expect(lc.listView[3]).toBe(2);
        expect(lc.listView[4]).toBe(1);
        expect(lc.listView[5]).toBe(undefined);


    });

    test("after sorting and filtering, reset the sort function should return filtered result", () => {
        // Arrange
        // create a filter function for testing
        // create a sort function for testing
        const lc = new ListCollection<number>();
        lc.raw = [1,2,3,4,5];
        // filter 
        lc.filterFunc = (a: number) => a > 3;
        // sort
        lc.sortFunc = (a: number, b: number) => b-a; // to sort descending

        // Act
        // reset the filter function ONLY.
        lc.sortFunc = null;
        // Assert
        // the listView should return the descending sorted result.
        expect(lc.listView[0]).toBe(4);
        expect(lc.listView[1]).toBe(5);
        expect(lc.listView[2]).toBe(undefined);
        expect(lc.listView[3]).toBe(undefined);
        expect(lc.listView[4]).toBe(undefined);
        expect(lc.listView[5]).toBe(undefined);
    });
});

describe('ListCollection: CRUD', () => {

    test("adding a new item to collection should appear both raw and list-view", ()=> {
        // Arrange
        const lc = new ListCollection<number>();
        lc.raw = [1,2,3,4,5];
        // Act
        lc.add(6);
        // Assert
        expect(lc.raw.length).toBe(6);
        expect(lc.listView.length).toBe(6);
        expect(lc.raw[5]).toBe(6);
        expect(lc.listView[5]).toBe(6);
    });

    test("with sorting function, adding a new item should appear in the correct position", ()=> {
        // Arrange
        const lc = new ListCollection<number>();
        lc.raw = [2,5,3,4,1];
        lc.sortFunc = (a: number, b: number) => b-a; // to sort descending
        // Act
        lc.add(6);
        // Assert
        expect(lc.raw.length).toBe(6);
        expect(lc.listView.length).toBe(6);
        expect(lc.raw[5]).toBe(6);
        expect(lc.listView[0]).toBe(6);

    });

    test("with a existed filter function, adding a new item should appear if it passes the filter", ()=> {
        // Arrange
        // create a filter function for testing
        const lc = new ListCollection<number>();
        lc.raw = [1,2,3,4,5];
        lc.filterFunc = (a: number) => a > 3;
        // Act
        lc.add(6);
        // Assert
        expect(lc.raw.length).toBe(6);
        expect(lc.listView.length).toBe(3);
    });

    test("with an existed filter function, adding a new item should not appear if it does not pass the filter", ()=> {
        // Arrange
        // create a filter function for testing
        const lc = new ListCollection<number>();
        lc.raw = [1,2,3,4,5];
        lc.filterFunc = (a: number) => a > 3;
        // Act
        lc.add(2);
        // Assert
        expect(lc.raw.length).toBe(6);
        expect(lc.listView.length).toBe(2);

    });

    test("removing an item should apply to both raw and list-view", ()=> {
        // Arrange
        const lc = new ListCollection<number>();
        lc.raw = [1,2,3,4,5];
        // Act
        lc.remove(3);
        // Assert
        expect(lc.raw.length).toBe(4);
        expect(lc.listView.length).toBe(4);
        expect(lc.raw[2]).toBe(4);
        expect(lc.listView[2]).toBe(4);
        
    });

});