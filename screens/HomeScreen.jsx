import { StatusBar } from "expo-status-bar";
import {
  View,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
// import { theme } from "../theme";
import { MagnifyingGlassIcon, MapIcon } from "react-native-heroicons/outline";
import { CalendarIcon, MapPinIcon } from "react-native-heroicons/solid";
import { debounce } from "lodash";
import { useCallback, useEffect, useState } from "react";
import { fetchLocations } from "../api/weather";
export default function HomeScreen() {
  const [showSearch, setShowSearch] = useState(false);
  const [locations, setLocations] = useState([]);

  const handleSearch = async (value) => {
    
    console.log("value", value);
    if (value.length > 2) {
      console.log("value", value);
      const { data } = await fetchLocations({ cityName: value });
      console.log("search Data", data);
      if (data && data.length > 0) {
        setLocations(data);
      }
    }
  };

  const handleTextDebounce = useCallback(
    debounce((text) => {
      handleSearch(text);
    }, 1200),
    [],
  );

  useEffect(() => {
    return () => {
      handleTextDebounce.cancel();
    };
  }, []);
  return (
    <View className="flex-1 relative">
      <StatusBar style="light" />
      <Image
        blurRadius={75}
        blur
        source={require("../assets/images/bg.png")}
        className="h-full w-full absolute"
      />
      <SafeAreaView>
        {/*search bar*/}
        <View className=" relative z-50 mx-4 " style={{ height: 56 }}>
          <View
            className="flex flex-row justify-end items-center rounded-full"
            style={{
              backgroundColor: showSearch
                ? "rgba(255,255,255,0.2)"
                : "transparent",
            }}
          >
            {showSearch ? (
              <TextInput
                onChangeText={handleTextDebounce}
                placeholder="Search city"
                placeholderTextColor={"lightgray"}
                className="px-6 h-10 text-base flex-1 text-white"
              />
            ) : null}
            <TouchableOpacity
              onPress={() => setShowSearch(!showSearch)}
              className="bg-gray-200 relative rounded-full p-3 "
            >
              <MagnifyingGlassIcon size="20" color="black" />
            </TouchableOpacity>
          </View>
          {locations.length > 0 && showSearch ? (
            <View className="absolute w-full bg-gray-300 top-16 rounded-lg">
              {locations.map((location, index) => (
                <TouchableOpacity
                  key={index}
                  className={`flex-row items-center border-0 p-3 px-4  ${locations.length - 1 > index && "border-b-2 border-b-gray-400"}`}
                >
                  <MapPinIcon size={20} color={"gray"} />
                  <Text className="text-gray-900 text-lg ml-2">Hello</Text>
                </TouchableOpacity>
              ))}
            </View>
          ) : null}
        </View>
        <View className="mx-4  justify-center items-center mb-2 ">
          <View className={"flex flex-row items-center gap-2"}>
            <MapPinIcon color={"white"} />
            <Text className="text-white text-center text-2xl font-bold flex items-center justify-between">
              London,
              <Text className="text-lg font-semibold text-gray-300">
                United Kingdom,
              </Text>
            </Text>
          </View>
          <View className="space-y-2 mt-6">
            <Text className="text-6xl text-yellow-500 font-semibold">
              25&#176;
            </Text>
          </View>
          <View className="flex-row justify-center">
            <Image
              source={require("../assets/images/cloud.png")}
              className="h-52 w-52"
            />
          </View>
          <View className="space-y-2 ">
            <Text className="text-xl text-white tracking-widest">
              Partly cloudy
            </Text>
          </View>
          <View className="flex-row justify-between gap-4 mx-4 mt-6">
            <View className={"flex flex-row gap-2 items-center"}>
              <Image
                source={require("../assets/icons/wind.png")}
                className="h-6 w-6"
              />
              <Text className="text-white font-semibold text-base">22 km</Text>
            </View>
            <View className={"flex flex-row gap-2 items-center"}>
              <Image
                source={require("../assets/icons/drop.png")}
                className="h-6 w-6"
              />
              <Text className="text-white font-semibold text-base">22%</Text>
            </View>
            <View className={"flex flex-row gap-2 items-center"}>
              <Image
                source={require("../assets/icons/sun.png")}
                className="h-6 w-6"
              />
              <Text className="text-white font-semibold text-base">
                6:50 AM
              </Text>
            </View>
          </View>
        </View>
        <View className="mb-2 space-y-3 mt-6">
          <View className="flex-row items-center mx-5 gap-2">
            <CalendarIcon color={"white"} size={22} />
            <Text className="text-white text-base">Daily Forecast</Text>
          </View>
          <ScrollView
            horizontal
            contentContainerStyle={{ paddingHorizontal: 15 }}
            showsHorizontalScrollIndicator={false}
            className="mt-6"
          >
            <View className="flex justify-center items-center w-24 rounded-xl py-3 gap-y-1 mr-4 bg-gray-500/30 ">
              <Image
                source={require("../assets/images/heavyrain.png")}
                className="h-10 w-10"
              />
              <Text className="text-gray-300">Monday</Text>
              <Text className="text-gray-100 text-xl font-semibold">
                13&#176;
              </Text>
            </View>
            <View className="flex justify-center items-center w-24 rounded-xl py-3 gap-y-1 mr-4 bg-gray-500/30 ">
              <Image
                source={require("../assets/images/heavyrain.png")}
                className="h-10 w-10"
              />
              <Text className="text-gray-300">Monday</Text>
              <Text className="text-gray-100 text-xl font-semibold">
                13&#176;
              </Text>
            </View>
            <View className="flex justify-center items-center w-24 rounded-xl py-3 gap-y-1 mr-4 bg-gray-500/30 ">
              <Image
                source={require("../assets/images/heavyrain.png")}
                className="h-10 w-10"
              />
              <Text className="text-gray-300">Monday</Text>
              <Text className="text-gray-100 text-xl font-semibold">
                13&#176;
              </Text>
            </View>
          </ScrollView>
        </View>
      </SafeAreaView>
    </View>
  );
}
