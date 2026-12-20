
import networkx as nx


def create_road_network():
    # Create a road network
    road_network = nx.Graph()

    # Add roads and their distances in kilometres
    roads = [
        ("Depot", "Junction 1", 5),
        ("Depot", "Junction 2", 8),
        ("Junction 1", "Village A", 4),
        ("Junction 1", "Junction 2", 2),
        ("Junction 2", "Village B", 6),
        ("Junction 2", "Village C", 5),
        ("Village A", "Village B", 7),
        ("Village B", "Village C", 3)
    ]

    road_network.add_weighted_edges_from(roads)

    return road_network


def find_delivery_route(road_network, start, destination):
    try:
        # Find the shortest route
        route = nx.shortest_path(
            road_network,
            source=start,
            target=destination,
            weight="weight"
        )

        # Calculate total distance
        distance = nx.shortest_path_length(
            road_network,
            source=start,
            target=destination,
            weight="weight"
        )

        return route, distance

    except (nx.NetworkXNoPath, nx.NodeNotFound):
        return None, None


if __name__ == "__main__":

    road_network = create_road_network()

    destinations = [
        "Village A",
        "Village B",
        "Village C"
    ]

    print("\nWINTERSHIELD DELIVERY ROUTE PLANNER")
    print("=" * 45)

    for destination in destinations:

        route, distance = find_delivery_route(
            road_network,
            "Depot",
            destination
        )

        print("\nDestination:", destination)

        if route:
            print("Shortest Route:", " -> ".join(route))
            print("Total Distance:", distance, "km")
        else:
            print("No available route!")
