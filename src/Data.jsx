import React, { createContext } from 'react'

const context = createContext()
const Data = ({ children }) => {
    const repo = [
        {
            id: 1,
            accordionHead: 'JavaScript Basics',
            accordionDesc: 'Learn variables, function and loops in JavaScript.'
        },
        {
            id:2,
            accordionHead:'React JS Overview',
            accordionDesc:'Understand components, state, and props in React.',
        },
        {
            id:3,
            accordionHead:'Node.js',
            accordionDesc:'Basic of server-side development with Node.js.'
        },
        {
            id:4,
            accordionHead:'Full-Stack Development',
            accordionDesc:'Build full-stack apps with React and node.js.'
        }
    ]
    return (
        <context.Provider value={repo}>
            {children}
        </context.Provider>
    )
}

export default Data
export {context}