
// import { useReducer } from 'react';
// import AddTask from './components/AddTask.jsx';
// import TaskList from './components/TaskList.jsx';
// import taskReducer from './taskReducer.js';

// export default function TaskApp() {
//   const [tasks, dispatch] = useReducer(taskReducer, initialTasks);


//   function getNextTaskId(tasks) {
//     const maxId = tasks.reduce((prev, current) => (prev.id > current.id ? prev.id : current.id));
//     return maxId + 1;
//   }

//   function handleAddTask(text) {
//     dispatch({
//       type: "added",
//       text: text,
//       id: getNextTaskId(tasks)
//     })

//   }

//   function handleChangeTask(task) {
//     dispatch({
//       type: "changed",
//       task: task
//     })

//   }

//   function handleDeleteTask(taskId) {
//     dispatch(
//       {
//         type: "deleted",
//         id: taskId
//       }
//     )

//   }

//   return (
//     <>
//       <h1>Prague itinerary</h1>
//       <AddTask onAddTask={handleAddTask} />
//       <TaskList
//         tasks={tasks}
//         onChangeTask={handleChangeTask}
//         onDeleteTask={handleDeleteTask}
//       />
//     </>
//   );
// }


// const initialTasks = [
//   { id: 0, text: 'Visit Kafka Museum', done: true },
//   { id: 1, text: 'Watch a puppet show', done: false },
//   { id: 2, text: 'Lennon Wall pic', done: false },
// ];



// use immer



import TasksProvider from '../contexts/TasksContext';
import AddTask from './AddTask';
import TaskList from './TaskList';

export default function TaskApp() {

    return (
        <>
            <TasksProvider>
                <h1>Prague itinerary</h1>
                <AddTask />
                <TaskList />
            </TasksProvider>
        </>
    );
}
