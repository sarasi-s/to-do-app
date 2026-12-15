import {test,  expect } from "@playwright/test";
import { ToDoPage } from "../pages/TodoPage";

test.beforeEach(async({page}) =>{

    await page.goto('https://demo.playwright.dev/todomvc');
});

test('Verify the 3 to-dos', async({page}) => {

    const toDoItem = new ToDoPage(page);

    //Add to do three times. 
    for (let i = 0; i < 3; i++){
         await toDoItem.addTodo(`To do ${i+1}`);

    }
    
    // Assert 3 items are left in the list
    await expect(toDoItem.countOfTodo).toHaveText('3 items left');

    // Assert the items added
    await expect(toDoItem.items).toHaveText(['To do 1', 'To do 2', 'To do 3']);
});