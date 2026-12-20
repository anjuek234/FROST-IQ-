
import networkx as nx
from route_planner import create_road_network, find_delivery_route


def simulate_road_closure(road_network, road_start, road_end):

    # Create a copy so the original road network remains unchanged
    updated_network = road_network.copy()

    print("\nROAD CLOSURE SIMULATION")
    print("=" * 45)

    if updated_network.has_edge(road_start, road_end):

        # Remove the blocked road
        updated_network.remove_edge(road_start, road_end)

        print("Blocked Road:", road_start, "to", road_end)

        # Find an alternative route
        route, distance = find_delivery_route(
            updated_network,
            "Depot",
            "Village A"
        )

        if route:
            print("Alternative Route:", " -> ".join(route))
            print("New Distance:", distance, "km")
        else:
            print("No alternative route available!")

    else:
        print("Road not found in the network!")


if __name__ == "__main__":

    road_network = create_road_network()

    simulate_road_closure(
        road_network,
        "Junction 1",
        "Village A"
    )
