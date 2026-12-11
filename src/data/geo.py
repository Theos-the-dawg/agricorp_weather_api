from geopy.geocoders import Nominatim
from geopy.distance import geodesic


# Initialize client (always provide a unique user_agent for OpenStreetMap's Nominatim)
geolocator = Nominatim(user_agent="my_geo_app_1")

# 1. Forward Geocoding (Address -> Coordinates)
location = geolocator.geocode("1600 Amphitheatre Parkway, Mountain View, CA")
print(f"Coords: ({location.latitude}, {location.longitude})")

# 2. Reverse Geocoding (Coordinates -> Address)
address = geolocator.reverse("-26.2547, 28.4426")
print(f"Address: {address.address}")

# 3. Calculate Distance between two points
point_a = (-26.2041, 28.0473)  # Johannesburg
point_b = (-33.9249, 18.4241)  # Cape Town
distance_km = geodesic(point_a, point_b).kilometers
print(f"Distance: {distance_km:.2f} km")