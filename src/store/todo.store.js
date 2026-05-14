
import { Todo } from '../todos/models/todo.model.js';

export const Filter = {
    All: 'all',
    Completed: 'Completed',
    Pending: 'Pending'
}

const state = {

    todos: [
        new Todo( 'Piedra del alma' ),
        new Todo( 'Piedra del infinito' ),
        new Todo( 'Piedra del tiempo' ),
        new Todo( 'Piedra del poder' ),
        new Todo( 'Piedra del realidad' ),

    ],
    filter: Filter.All,
    }

    const initStore = () => {
        loadStore();
        console.log('InitStore 🥑');
    }

    const loadStore = () => {
        if( !localStorage.getItem( 'state' ) ) return;
        
        const { todos = [], filter = Filter.All } = JSON.parse( localStorage.getItem( 'state' ) );
        state.todos  = todos;
        state.filter = filter;

    }   


    const saveStateToSlocalStorage = () => {
        
        localStorage.setItem( 'state', JSON.stringify( state ) )
    }

    const getTodos = ( filter = Filter.All ) => {
        switch( filter ) {
            case Filter.All:
                return [...state.todos];
            case Filter.Completed:
                return state.todos.filter( todo => todo.done );
            case Filter.Pending:
                return state.todos.filter( todo => todo.done === false );
        
                default: 
                    throw new Error( 'Option ${ filter } is not valid' )
    
        }
    }
    /**
     * 
     * @param {String} description 
     */
    const addTodo = ( description ) => {
        if( !description ) throw new Error( 'Description is requiere' );
    
        state.todos.push( new Todo( description ) );
    
        saveStateToSlocalStorage();

    }

    /**
     * 
     * @param {String} todoId 
     */
    const toggleTodo = ( todoId ) => {
        state.todos = state.todos.map( todo =>{
            if( todo.id === todoId ) {
                todo.done = !todo.done;
            }
            return todo;
        } );
        saveStateToSlocalStorage();

    }

    const deleteTodo = ( todoId ) => {
        state.todos = state.todos.filter( todo => todo.id !== todoId );
    }

    const deleteCompleted = () => {
        state.todos = state.todos.filter( todo => todo.done );
        saveStateToSlocalStorage();
    }

    const setFilter = ( newFilter = Filter.All ) => {
        if ( !Object.values( Filter ).includes( newFilter ) ) {
        throw new Error(`Option ${ newFilter } is not valid.`); }
        state.filter = newFilter;
        saveStateToSlocalStorage();
    }

    const getCurrentFilter = () => {
        return state.filter;
    }

export default {
    initStore,
    loadStore,
    toggleTodo,
    deleteTodo,
    deleteCompleted,
    setFilter,
    getTodos,
    addTodo,
    getCurrentFilter
}