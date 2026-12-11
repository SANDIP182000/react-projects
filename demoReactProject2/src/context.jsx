import { createContext, useContext } from "react";

const userContext = createContext(null);

function useHello() {
    const context = useContext(userContext);

    if (context === null) {
        throw new Error("useHello must be used within a userContext.Provider");
    }

    return context;
}

export { useHello };
export default userContext;
