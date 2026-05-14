
import html from './app.html?raw'
import todoStore, { Filter } from '../store/todo.store';
import { renderTodos, renderPending } from './use-cases';

const ElementIds = {
    clearCompletedButton: '.clear-completed',
    TodoList: '.todo-list',
    NewTodoInput: '#new-todo-input',
    TodoFilters: '.filtro',
    PendingCountLabel: '#pending-count'
}

/**
 * 
 * @param {String} elementId 
 */
export const App = ( elementId ) => {

    const displayTodos = () => {
        const todos = todoStore.getTodos( todoStore.getCurrentFilter() );
        renderTodos( ElementIds.TodoList, todos );
        updatePendingCount();
    }

    const updatePendingCount = () => {
        renderPending( ElementIds.PendingCountLabel );
    } 

    // Fíjate en el primer "(" y el ")" antes de los últimos "()"
    ( () => { 
        const app = document.createElement('div');
        app.innerHTML = html;
        document.querySelector( elementId ).append( app );
        displayTodos();
    } )(); 

//Referencias HTML
const newDescriptionInput = document.querySelector( ElementIds.NewTodoInput );
const TodoListUL = document.querySelector( ElementIds.TodoList );
const clearCompletedButton = document.querySelector( ElementIds.clearCompletedButton )
const filterLIs = document.querySelectorAll( ElementIds.TodoFilters );

//Listeners
newDescriptionInput.addEventListener( 'keyup', ( event ) => {
    if( event.keyCode !== 13 ) return;
    if( event.target.value.trim().length === 0 ) return;

    todoStore.addTodo( event.target.value );
    displayTodos();
    event.target.value = '';
} )

TodoListUL.addEventListener( 'click', ( event ) => {
    const element = event.target.closest( '[data-id]' );
    todoStore.toggleTodo( element.getAttribute('data-id') );
    displayTodos();
} );

TodoListUL.addEventListener( 'click', ( event ) => {
    const isDestroyElement = event.target.className === 'destroy'
    const element = event.target.closest( '[data-id]' );
    if( !element || !isDestroyElement ) return;
    
    todoStore.deleteTodo( element.getAttribute('data-id') );
    displayTodos();
} );

clearCompletedButton.addEventListener( 'click', () => {
    todoStore.deleteCompleted();
    displayTodos();
} )

filterLIs.forEach( element => {
    element.addEventListener( 'click', ( element ) => {
        filterLIs.forEach( el=> el.classList.remove( 'selected' ) );
        element.target.classList.add( 'selected' );
        switch( element.target.text ){
            case 'Todos':
                todoStore.setFilter( Filter.all )
                break;
            case 'Pendientes':
                todoStore.setFilter( Filter.Pending )
                break;
            case 'Completados':
                todoStore.setFilter( Filter.Completed )
                break;
        };
        displayTodos();
    } )
})

};