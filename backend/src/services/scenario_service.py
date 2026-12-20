
from src.models.scenario import (
    ROADS,
    DESTINATIONS,
    START_LOCATION
)


def find_route(start, destination, blocked_road=None):

    distances = {start: 0}
    previous = {}
    unvisited = {start}

    while unvisited:

        current = min(
            unvisited,
            key=lambda node: distances[node]
        )

        unvisited.remove(current)

        if current == destination:
            break

        connected_roads = [
            road for road in ROADS
            if road["id"] != blocked_road
            and (
                road["from"] == current
                or road["to"] == current
            )
        ]

        for road in connected_roads:

            next_location = (
                road["to"]
                if road["from"] == current
                else road["from"]
            )

            new_distance = (
                distances[current] + road["distance"]
            )

            if new_distance < distances.get(
                next_location, float("inf")
            ):
                distances[next_location] = new_distance
                previous[next_location] = current
                unvisited.add(next_location)

    if destination not in distances:
        return None

    path = []
    current = destination

    while current != start:
        path.append(current)
        current = previous[current]

    path.append(start)
    path.reverse()

    return {
        "path": path,
        "distance": distances[destination]
    }


def run_simulation(blocked_road):

    if blocked_road not in {
        road["id"] for road in ROADS
    }:
        raise ValueError("Invalid road ID")

    results = []

    for destination in DESTINATIONS:

        original = find_route(
            START_LOCATION,
            destination
        )

        alternative = find_route(
            START_LOCATION,
            destination,
            blocked_road
        )

        affected = (
            alternative is None
            or original["distance"] != alternative["distance"]
        )

        results.append({
            "destination": destination,
            "original": original,
            "alternative": alternative,
            "affected": affected
        })

    return {
        "blockedRoad": blocked_road,
        "results": results,
        "affectedCount": sum(
            item["affected"] for item in results
        ),
        "unreachableCount": sum(
            item["alternative"] is None
            for item in results
        )
    }
