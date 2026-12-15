import { type Page, type Locator } from "@playwright/test";

export class ToDoPage{

    readonly todo : Locator;
    readonly countOfTodo : Locator;
    readonly items : Locator;

    constructor(page: Page){
        this.todo = page.getByPlaceholder('What needs to be done?');
        this.countOfTodo = page.getByTestId('todo-count');
        this.items = page.getByTestId('todo-item');
        //page.getByRole('checkbox', {name: 'Toggle Todo'});
    }

    async addTodo(text: string) : Promise<void> {
        await this.todo.fill(text);
        await this.todo.press('Enter');
    }

    async completeTodo(name: string) : Promise<void> {
        const lineToCheck = this.items.filter({hasText: name});
        const checkbox_item = lineToCheck.getByRole('checkbox', {name: 'Toggel Todo'});

        await checkbox_item.check();

    }
}