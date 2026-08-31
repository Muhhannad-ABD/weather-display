import {createContext} from "react";
 type post = {
    id: number,
    title: string,
    content: string
};
export const PostContext = createContext<post[]>([]);