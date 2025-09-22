"use client"
import { signIn, signOut, useSession } from "next-auth/react"

export function Appbar() {
    const session = useSession();
    return(
        <>
            <div className="flex justify-between">
                <div>
                    Music app
                </div>
                <div>
                    {!session.data?.user && <button className="m-2 p-2"onClick={() => {
                        signIn()
                    }}>signin</button>}

                    {session.data?.user && <button className="m-2 p-2"onClick={() => {
                        signOut()
                    }}>logout</button>}
                    
                </div>
            </div>
        </>
    )
}