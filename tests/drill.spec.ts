import {test,  expect } from "@playwright/test";
import { ToDoPage } from "../pages/TodoPage";

test.beforeEach(async({page}) =>{

    await page.goto('https://demo.playwright.dev/todomvc');
});

test('Test for loop', async({page})=>{

    const ind_item = new ToDoPage(page);
    const fruits = ['banana', 'apple', 'kiwi'];

for(let i=0; i <5 ;i++){
    const num = await ind_item.addTodo(`To do ${i+1}`);
    console.log(num);
}

for(const fruit of fruits){
    await ind_item.addTodo(fruit);
    console.log(`I like ${fruit}`);
}

await expect(ind_item.items).toHaveText(fruits);

});
