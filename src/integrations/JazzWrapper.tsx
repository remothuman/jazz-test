import { JazzReactProvider } from "jazz-tools/react";
import { JazzFestAccount } from "../lib/jazz-demo/schema";

const apiKey = import.meta.env.VITE_JAZZ_API_KEY;

export function JazzWrapper({ children }: { children: React.ReactNode }) {
    return (
        <JazzReactProvider
            sync={{
                peer: `wss://cloud.jazz.tools/?key=${apiKey}`,
            }}
            AccountSchema={JazzFestAccount}
        >
            {children}
        </JazzReactProvider>
    );
}