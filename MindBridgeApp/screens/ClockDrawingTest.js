import React, { useRef, useState, useCallback } from "react";
import { View, Text, TouchableOpacity, Alert, StyleSheet, Dimensions } from "react-native";
// Skia components
import { Canvas, Path, useCanvasRef, Skia } from "@shopify/react-native-skia";

const { width } = Dimensions.get("window");

// Define the stroke properties for drawing
const strokeProps = {
    style: 'stroke',
    strokeJoin: 'round',
    strokeWidth: 3,
    color: "#000",
    antiAlias: true,
};

export default function ClockDrawingTest({ navigation }) {
    // CanvasRef for taking snapshots (saving)
    const skiaRef = useCanvasRef();
    
    // State for tracking drawing paths
    const [currentPath, setCurrentPath] = useState(null); // The path currently being drawn
    const [allPaths, setAllPaths] = useState([]);      // Array of completed paths

    // --- Touch Handlers (Core Drawing Logic) ---
    
    // Helper function to safely extract coordinates from the touch event
    const getCoordinates = (event) => {
        // Skia touch event typically contains x, y properties on the event object itself
        if (event && typeof event.x === 'number' && typeof event.y === 'number') {
            return { x: event.x, y: event.y };
        }
        // Handle cases where coordinates might be in an array (e.g., legacy touch handlers)
        const touch = Array.isArray(event) ? event[0] : event;
        if (touch && typeof touch.x === 'number' && typeof touch.y === 'number') {
            return { x: touch.x, y: touch.y };
        }
        return null;
    };

    // 1. When the touch starts
    const onTouchStart = useCallback((event) => {
        const coords = getCoordinates(event);
        if (!coords) return; 

        const newPath = Skia.Path.Make();
        newPath.moveTo(coords.x, coords.y);
        setCurrentPath(newPath);
    }, []);

    // 2. When the touch is moving
    const onTouchActive = useCallback((event) => {
        const coords = getCoordinates(event);
        if (!coords) return;

        if (currentPath) {
            currentPath.lineTo(coords.x, coords.y);
            // Use copy() to trigger a state update and force re-render
            setCurrentPath(currentPath.copy()); 
        }
    }, [currentPath]);

    // 3. When the touch ends 
    const onTouchEnd = useCallback(() => {
        if (currentPath) {
            // Add the completed path to the array of all paths
            setAllPaths((prev) => [...prev, currentPath]);
            setCurrentPath(null); // Clear the current drawing path
        }
    }, [currentPath]);
    
    // --- Button Actions ---

    // Function to clear all drawings
    const handleClear = () => {
        setAllPaths([]);
        setCurrentPath(null);
        Alert.alert("Cleared", "Drawing canvas has been cleared.");
    };
    
    // Function to save the drawing as an image snapshot
    const handleSave = () => {
        const image = skiaRef.current.makeImageSnapshot();

        if (image) {
            // In a real app, you would send base64Data to a server or local storage.
            // const base64Data = image.encodeToBase64();

            Alert.alert(
                "✅ Saved", 
                "Drawing snapshot captured. Proceeding to the previous screen.",
                [
                    { text: "OK", onPress: () => navigation.goBack() }
                ]
            );
        } else {
            Alert.alert("❌ Failed", "Could not save drawing snapshot.");
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>🕒 Clock Drawing Test</Text>
            <Text style={styles.instruction}>
                Please draw a clock showing the time as 10 past 11.
            </Text>

            <View style={styles.canvasContainer}>
                <Canvas
                    ref={skiaRef}
                    style={styles.canvas}
                    onTouchStart={onTouchStart}
                    onTouchMove={onTouchActive}
                    onTouchEnd={onTouchEnd} 
                >
                    {/* Render all saved paths */}
                    {allPaths.map((path, index) => (
                        <Path key={index} path={path} {...strokeProps} />
                    ))}
                    {/* Render the path currently being drawn */}
                    {currentPath && <Path path={currentPath} {...strokeProps} />}
                </Canvas>
            </View>

            <View style={styles.buttons}>
                <TouchableOpacity style={[styles.button, { backgroundColor: '#FF6347' }]} onPress={handleClear}>
                    <Text style={styles.buttonText}>Clear</Text>
                </TouchableOpacity>

                <TouchableOpacity style={[styles.button, { backgroundColor: '#4CAF50' }]} onPress={handleSave}>
                    <Text style={styles.buttonText}>Save & Submit</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const { width: windowWidth } = Dimensions.get("window");

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: "#f0f4f8",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 10,
        color: '#333',
    },
    instruction: {
        fontSize: 16,
        textAlign: "center",
        marginBottom: 15,
        color: '#555',
    },
    canvasContainer: {
        // Use a fixed aspect ratio for the clock face
        width: windowWidth * 0.9,
        height: windowWidth * 0.9,
        borderWidth: 2,
        borderColor: "#007bff",
        borderRadius: 10,
        overflow: "hidden",
        marginBottom: 20,
        backgroundColor: "#fff",
        alignSelf: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 5,
        elevation: 8,
    },
    canvas: {
        flex: 1,
    },
    buttons: {
        flexDirection: "row",
        justifyContent: "space-around",
    },
    button: {
        padding: 12,
        borderRadius: 8,
        width: windowWidth * 0.35,
        alignItems: "center",
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
        elevation: 5,
    },
    buttonText: {
        color: "white",
        fontSize: 16,
        fontWeight: '600',
    },
});
