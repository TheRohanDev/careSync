import React, { useState } from "react";
import {
	View,
	Text,
	Pressable,
	ScrollView,
	FlatList,
	ActivityIndicator,
} from "react-native";

type Medication = {
	id: string;
	name: string;
	time: string;
	dosage: string;
	taken: boolean;
};

const MEDICATIONS: Medication[] = [
	{ id: "1", name: "Vitamin D3", time: "08:00 AM", dosage: "1000 IU", taken: false },
	{ id: "2", name: "Omega-3", time: "12:00 PM", dosage: "1000 mg", taken: true },
	{ id: "3", name: "Magnesium", time: "09:00 PM", dosage: "400 mg", taken: false },
];

export default function HomeScreen() {
	const [refreshing, setRefreshing] = useState(false);

	const handleRefresh = () => {
		setRefreshing(true);
		setTimeout(() => setRefreshing(false), 1000);
	};

	const toggleMedication = (id: string) => {
		// Placeholder for marking medication as taken
	};

	return (
		<ScrollView
			refreshControl={
				<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
			}
			className="flex-1 p-4"
		>
			<View className="mb-6">
				<Text className="text-2xl font-bold text-foreground">Good morning,</Text>
				<Text className="mt-1 text-muted-foreground">
					Here's your health overview
				</Text>
			</View>

			<View className="mb-6">
				<Text className="text-lg font-semibold text-foreground mb-3">
					Today's Medications
				</Text>
				<FlatList
					data={MEDICATIONS}
					keyExtractor={(item) => item.id}
					renderItem={({ item }) => (
						<Pressable
							onPress={() => toggleMedication(item.id)}
							className="px-4 py-3 bg-card rounded-xl flex-row items-center justify-between mb-2"
						>
							<View className="flex-row items-center space-x-3">
								<View
									className={`w-8 h-8 rounded-lg ${
										item.taken ? "bg-green-500" : "bg-primary"
									}`}
								/>
								<View>
									<Text className="text-foreground font-medium">
										{item.name}
									</Text>
									<Text className="text-xs text-muted-foreground">
										{item.dosage} • {item.time}
									</Text>
								</View>
							</View>
							<View
								className={`w-5 h-5 rounded-full ${
									item.taken ? "bg-green-500" : "bg-muted"
								}`}
							/>
						</Pressable>
					)}
				/>
			</View>

			<View className="mb-6">
				<Text className="text-lg font-semibold text-foreground mb-3">
					Quick Actions
				</Text>
				<View className="flex-row gap-3">
					<Pressable className="flex-1 px-4 py-4 bg-primary rounded-xl">
						<Text className="text-white text-center font-medium">
							Log Symptom
						</Text>
					</Pressable>
					<Pressable
						className="flex-1 px-4 py-4 bg-card rounded-xl border border-border"
					>
						<Text className="text-foreground text-center font-medium">
							View Records
						</Text>
					</Pressable>
				</View>
			</View>

			<View className="mb-6">
				<Text className="text-lg font-semibold text-foreground mb-3">
					Health Tips
				</Text>
				<View className="px-4 py-4 bg-card rounded-xl">
					<Text className="text-foreground font-medium">Stay hydrated</Text>
					<Text className="mt-1 text-sm text-muted-foreground">
						Aim for 8 glasses of water daily to support overall wellness.
					</Text>
				</View>
			</View>
		</ScrollView>
	);
}

function RefreshControl({
	refreshing,
	onRefresh,
}: {
	refreshing: boolean;
	onRefresh: () => void;
}) {
	return (
		<View className="flex-row items-center justify-center py-4">
			<ActivityIndicator size="small" color="#000000" />
			<Text className="ml-2 text-xs text-muted-foreground">
				{refreshing ? "Refreshing..." : ""}
			</Text>
		</View>
	);
}
