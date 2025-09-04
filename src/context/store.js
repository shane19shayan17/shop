"use client";
import { createContext, useState } from "react";

// create context fo store
export const storeContext = createContext();


const Store = ({ children }) => {
    const [storeData, setStoreData] = useState([]);

    return (
        <storeContext.Provider value={{ storeData, setStoreData }}>
            {children}
        </storeContext.Provider>
    );
}

export default Store;