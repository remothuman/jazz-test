import { createFileRoute } from "@tanstack/react-router";
import { NewBand, FestivalComponent } from "../lib/jazz-demo/components";

export const Route = createFileRoute("/jazzdemo/{-$festivalId}")({
    component: RouteComponent,
});

function RouteComponent() {
    const { festivalId } = Route.useParams() // festivalId is the id of the festival
    return (
        <div>
            <NewBand festivalId={festivalId} />
            <FestivalComponent festivalId={festivalId} />
        </div>
    );
}
