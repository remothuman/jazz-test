import { createFileRoute } from "@tanstack/react-router";
import { NewBand, Festival } from "../lib/jazz-demo/components";

export const Route = createFileRoute("/jazzdemo")({
    component: RouteComponent,
});

function RouteComponent() {
    return (
        <div>
            <NewBand />
            <Festival />
        </div>
    );
}
