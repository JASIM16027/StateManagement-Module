
export function getNextTaskId(tasks) {
    const maxId = tasks.reduce((prev, current) => (prev.id > current.id ? prev.id : current.id));
    return maxId + 1;
}