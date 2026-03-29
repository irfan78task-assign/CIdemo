import sum from "./sum.js";

describe("sum fnx ",()=>{
    test ("add 2+2 is equal = 4",()=>{
    expect(sum(2,2)).toBe(4)
}),
    test("add second -5+-5 equal = -10",()=>{
        expect(sum(-5,-5)).toBe(-10)
    })
})