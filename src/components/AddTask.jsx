// import { useState } from 'react';

// export default function AddTask({ onAddTask }) {
//     const [text, setText] = useState('');
//     return (
//         <>
//             <input
//                 placeholder="Add task"
//                 value={text}
//                 onChange={(e) => setText(e.target.value)}
//             />
//             <button
//                 onClick={() => {
//                     setText('');
//                     onAddTask(text);
//                 }}>
//                 Add
//             </button>
//         </>
//     );
// }


import { useContext, useState } from 'react';
import { TaskContext, TaskDispatchContext } from '../contexts/TasksContext';
import { getNextTaskId } from '../utils/getNextId';

export default function AddTask() {
    const [text, setText] = useState('');
    const dispatch = useContext(TaskDispatchContext);
    const tasks = useContext(TaskContext);


    return (
        <>
            <input
                placeholder="Add task"
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <button
                onClick={() => {
                    setText('');
                    dispatch({
                        type: 'added',
                        id: getNextTaskId(tasks),
                        text
                    })
                }}>
                Add
            </button>
        </>
    );
}
