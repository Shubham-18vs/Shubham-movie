import { Tabs } from "expo-router"

export default function TabsLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="movies"
        options={{ title: "Movies" }}
      />

      <Tabs.Screen
        name="search"
        options={{ title: "Search Results" }}
      />

      <Tabs.Screen
        name="tv"
        options={{ title: "TV Shows" }}
      />
    </Tabs>
  )
}
