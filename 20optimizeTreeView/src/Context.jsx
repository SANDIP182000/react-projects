import { createContext, useContext, useState } from "react";

const treeViewContext = createContext(null)

const Treeview = ({children}) => {
    const [home, setHome] = useState(true);
    const [about, setAbout] = useState(true);
    const [contact, setContact] = useState(true);
    const [order, setOrder] = useState(true);


    return ( 
        <>
            <treeViewContext.Provider value={{
                home, 
                about,
                contact,
                order,
                setHome,
                setAbout, 
                setContact,
                setOrder
            }}>
                {children}
            </treeViewContext.Provider>
        </>
     );
}

const UseTreeView = ()=>{
    return useContext(treeViewContext);
}

export { treeViewContext, Treeview, UseTreeView }