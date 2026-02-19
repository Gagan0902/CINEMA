import { useState, useEffect } from 'react';

const useMyList = () => {
    const [list, setList] = useState([]);

    useEffect(() => {
        const storedList = JSON.parse(localStorage.getItem('myList')) || [];
        setList(storedList);
    }, []);

    const addToMyList = (movie) => {
        const newList = [...list, movie];
        setList(newList);
        localStorage.setItem('myList', JSON.stringify(newList));
    };

    const removeFromMyList = (movie) => {
        const newList = list.filter(m => m.id !== movie.id);
        setList(newList);
        localStorage.setItem('myList', JSON.stringify(newList));
    };

    const isInMyList = (movie) => {
        return list.some(m => m.id === movie.id);
    };

    return { list, addToMyList, removeFromMyList, isInMyList };
};

export default useMyList;
