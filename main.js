import './style.css';
// Importamos la función App usando llaves {} porque es un export nombrado
import { App } from './src/todos/app';

import todoStore from './src/store/todo.store'; 

todoStore.initStore();
// Ahora App ya está definida y podemos llamarla
App( '#app' );

