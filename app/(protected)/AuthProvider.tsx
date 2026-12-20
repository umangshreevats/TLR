"use client";
import { 
    useState, 
    useContext, 
    createContext, 
    SetStateAction
} from "react";


type AuthContextValue = {
    user: any
}

export const AuthContext = createContext<AuthContextValue | null>(null);


export const AuthProvider = ({ children, userData }: { children: React.ReactNode, userData: any }) => {


    const [user] = useState<any | null>(userData ?? null);


    if(!user) {

        return <div className="w-full">Failed to fetch user data</div>
    }


    return <AuthContext.Provider value={{ user }}>
    {children}
    </AuthContext.Provider>
}


export const useAuth = () => {

    return useContext(AuthContext);
}
