import {test, expect} from "@playwright/test"
import { ToDoPage } from "../pages/TodoPage";


test.beforeEach(async({page})=> {

    await page.goto('https://demo.playwright.dev/todomvc');
});

test('Verify Completion of to-do list', async({page}) =>{
    const pickItem = new ToDoPage(page);
    const tasks = ['Buy milk', 'Pay bills', 'Call mom'];

    for(const task of tasks){
        await pickItem.addTodo(task);
    }

    //To filter the pay bills.
    await pickItem.completeTodo('Pay bills');

    //Verify the list
    await expect(pickItem.countOfTodo).toHaveText('2 items left');
    

})
