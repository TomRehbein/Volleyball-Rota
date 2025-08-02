const data = [
    {
        meta: {
            title: "S auf 1 - Aufschlag",
        },
        data: {
            player1: {
                name: "1 S",
                color: "red",
                textColor: "white",
                defaultPosition: { x: 80, y: 110 },
                keyframes: [{ x: 80, y: 70, startTime: 1500, duration: 500 }],
            },
            player2: {
                name: "2 OH",
                color: "blue",
                textColor: "white",
                defaultPosition: { x: 60, y: 5 },
                keyframes: [{ x: 80, y: 5, startTime: 1000, duration: 1000 }],
            },
            player3: {
                name: "3 MB",
                color: "green",
                textColor: "white",
                defaultPosition: { x: 50, y: 15 },
                keyframes: [{ x: 20, y: 5, startTime: 1000, duration: 1000 }],
            },
            player4: {
                name: "4 S",
                color: "red",
                textColor: "white",
                defaultPosition: { x: 45, y: 5 },
                keyframes: [{ x: 50, y: 5, startTime: 1000, duration: 1000 }],
            },
            player5: {
                name: "5 OH",
                color: "blue",
                textColor: "white",
                defaultPosition: { x: 20, y: 70 },
                keyframes: [],
            },
            player6: {
                name: "6 Lib",
                color: "black",
                textColor: "white",
                defaultPosition: { x: 50, y: 75 },
                keyframes: [],
            },
            ball: {
                name: "",
                color: "black",
                textColor: "white",
                defaultPosition: { x: 80, y: 105 },
                keyframes: [
                    { x: 50, y: -50, startTime: 1000, duration: 1000 },
                ],
            },
        },
    },
    {
        meta: {
            title: "S auf 1 - Annahme",
        },
        data: {
            player1: {
                name: "1 S",
                color: "red",
                textColor: "white",
                defaultPosition: { x: 80, y: 75 },
                keyframes: [
                    { x: 80, y: 70, startTime: 1000, duration: 500 },
                    { x: 55, y: 80, startTime: 3200, duration: 800 },
                    { x: 80, y: 70, startTime: 4200, duration: 800 },
                ],
            },
            player2: {
                name: "2 OH",
                color: "blue",
                textColor: "white",
                defaultPosition: { x: 95, y: 33 },
                keyframes: [
                    { x: 95, y: 40, startTime: 1000, duration: 1000 },
                    { x: 90, y: 5, startTime: 3000, duration: 1000 },
                    { x: 75, y: 20, startTime: 3500, duration: 600 },
                    { x: 80, y: 5, startTime: 4200, duration: 800 },
                ],
            },
            player3: {
                name: "3 MB",
                color: "green",
                textColor: "white",
                defaultPosition: { x: 8, y: 33 },
                keyframes: [
                    { x: 5, y: 40, startTime: 1000, duration: 1000 },
                    { x: 10, y: 10, startTime: 3000, duration: 1000 },
                    { x: 20, y: 5, startTime: 4200, duration: 800 },
                ],
            },
            player4: {
                name: "4 S",
                color: "red",
                textColor: "white",
                defaultPosition: { x: 5, y: 10 },
                keyframes: [
                    { x: 65, y: 15, startTime: 1000, duration: 1000 },
                    { x: 40, y: 10, startTime: 3200, duration: 800 },
                    { x: 50, y: 5, startTime: 4200, duration: 800 },
                ],
            },
            player5: {
                name: "5 OH",
                color: "blue",
                textColor: "white",
                defaultPosition: { x: 20, y: 75 },
                keyframes: [
                    { x: 20, y: 70, startTime: 1000, duration: 500 },
                    { x: 10, y: 40, startTime: 3200, duration: 800 },
                    { x: 20, y: 70, startTime: 4200, duration: 800 },
                ],
            },
            player6: {
                name: "6 Lib",
                color: "black",
                textColor: "white",
                defaultPosition: { x: 50, y: 80 },
                keyframes: [
                    { x: 50, y: 75, startTime: 1000, duration: 500 },
                    { x: 50, y: 55, startTime: 2500, duration: 500 },
                    { x: 35, y: 35, startTime: 3200, duration: 800 },
                    { x: 50, y: 75, startTime: 4200, duration: 800 },
                ],
            },
            ball: {
                name: "",
                color: "black",
                textColor: "white",
                defaultPosition: { x: 50, y: -20 },
                keyframes: [
                    { x: 50, y: 70, startTime: 1000, duration: 1000 },
                    { x: 60, y: 15, startTime: 2000, duration: 1000 },
                    { x: 10, y: 5, startTime: 3000, duration: 1000 },
                    { x: 10, y: -100, startTime: 4000, duration: 1000 },
                ],
            },
        },
    },
    {
        meta: {
            title: "OH auf 1 - Aufschlag",
        },
        data: {
            player1: {
                name: "1 OH",
                color: "blue",
                textColor: "white",
                defaultPosition: { x: 80, y: 110 },
                keyframes: [{ x: 80, y: 70, startTime: 1500, duration: 500 }],
            },
            player2: {
                name: "2 MB",
                color: "green",
                textColor: "white",
                defaultPosition: { x: 60, y: 10 },
                keyframes: [{ x: 80, y: 5, startTime: 1000, duration: 1000 }],
            },
            player3: {
                name: "3 S",
                color: "red",
                textColor: "white",
                defaultPosition: { x: 50, y: 5 },
                keyframes: [{ x: 50, y: 5, startTime: 1000, duration: 1000 }],
            },
            player4: {
                name: "4 OH",
                color: "blue",
                textColor: "white",
                defaultPosition: { x: 40, y: 10 },
                keyframes: [{ x: 20, y: 5, startTime: 1000, duration: 1000 }],
            },
            player5: {
                name: "5 Lib",
                color: "black",
                textColor: "white",
                defaultPosition: { x: 45, y: 75 },
                keyframes: [{ x: 50, y: 75, startTime: 1000, duration: 1000 }],
            },
            player6: {
                name: "6 S",
                color: "red",
                textColor: "white",
                defaultPosition: { x: 50, y: 85 },
                keyframes: [{ x: 20, y: 70, startTime: 1000, duration: 1000 }],
            },
            ball: {
                name: "",
                color: "black",
                textColor: "white",
                defaultPosition: { x: 80, y: 105 },
                keyframes: [
                    { x: 50, y: -50, startTime: 1000, duration: 1000 },
                ],
            },
        },
    },
    {
        meta: {
            title: "OH auf 1 - Annahme",
        },
        data: {
            player1: {
                name: "1 OH",
                color: "blue",
                textColor: "white",
                defaultPosition: { x: 80, y: 75 },
                keyframes: [
                    { x: 80, y: 70, startTime: 1000, duration: 500 },
                    { x: 55, y: 80, startTime: 3200, duration: 800 },
                    { x: 80, y: 70, startTime: 4200, duration: 800 },
                ],
            },
            player2: {
                name: "2 MB",
                color: "green",
                textColor: "white",
                defaultPosition: { x: 95, y: 33 },
                keyframes: [
                    { x: 95, y: 40, startTime: 1000, duration: 1000 },
                    { x: 90, y: 5, startTime: 3000, duration: 1000 },
                    { x: 75, y: 20, startTime: 3500, duration: 600 },
                    { x: 80, y: 5, startTime: 4200, duration: 800 },
                ],
            },
            player3: {
                name: "3 S",
                color: "red",
                textColor: "white",
                defaultPosition: { x: 65, y: 15 },
                keyframes: [
                    { x: 40, y: 10, startTime: 3200, duration: 800 },
                    { x: 50, y: 5, startTime: 4200, duration: 800 },
                ],
            },
            player4: {
                name: "4 OH",
                color: "blue",
                textColor: "white",
                defaultPosition: { x: 5, y: 33 },
                keyframes: [
                    { x: 5, y: 40, startTime: 1000, duration: 1000 },
                    { x: 10, y: 10, startTime: 3000, duration: 1000 },
                    { x: 20, y: 5, startTime: 4200, duration: 800 },
                ],
            },
            player5: {
                name: "5 Lib",
                color: "black",
                textColor: "white",
                defaultPosition: { x: 20, y: 75 },
                keyframes: [
                    { x: 20, y: 70, startTime: 1000, duration: 500 },
                    { x: 10, y: 40, startTime: 3200, duration: 800 },
                    { x: 50, y: 75, startTime: 4200, duration: 800 },
                ],
            },
            player6: {
                name: "6 S",
                color: "red",
                textColor: "white",
                defaultPosition: { x: 50, y: 80 },
                keyframes: [
                    { x: 50, y: 75, startTime: 1000, duration: 500 },
                    { x: 50, y: 55, startTime: 2500, duration: 500 },
                    { x: 35, y: 35, startTime: 3200, duration: 800 },
                    { x: 20, y: 70, startTime: 4200, duration: 800 },
                ],
            },
            ball: {
                name: "",
                color: "black",
                textColor: "white",
                defaultPosition: { x: 50, y: -20 },
                keyframes: [
                    { x: 50, y: 70, startTime: 1000, duration: 1000 },
                    { x: 60, y: 15, startTime: 2000, duration: 1000 },
                    { x: 10, y: 5, startTime: 3000, duration: 1000 },
                    { x: 10, y: -100, startTime: 4000, duration: 1000 },
                ],
            },
        },
    },
    {
        meta: {
            title: "MB auf 1 - Aufschlag",
        },
        data: {
            player1: {
                name: "1 MB",
                color: "green",
                textColor: "white",
                defaultPosition: { x: 80, y: 110 },
                keyframes: [{ x: 80, y: 70, startTime: 1500, duration: 500 }],
            },
            player2: {
                name: "2 S",
                color: "red",
                textColor: "white",
                defaultPosition: { x: 55, y: 5 },
                keyframes: [{ x: 50, y: 5, startTime: 1000, duration: 1000 }],
            },
            player3: {
                name: "3 OH",
                color: "blue",
                textColor: "white",
                defaultPosition: { x: 50, y: 15 },
                keyframes: [{ x: 80, y: 5, startTime: 1000, duration: 1000 }],
            },
            player4: {
                name: "4 MB",
                color: "green",
                textColor: "white",
                defaultPosition: { x: 40, y: 5 },
                keyframes: [{ x: 20, y: 5, startTime: 1000, duration: 1000 }],
            },
            player5: {
                name: "5 S",
                color: "red",
                textColor: "white",
                defaultPosition: { x: 20, y: 75 },
                keyframes: [{ x: 20, y: 70, startTime: 1000, duration: 500 }],
            },
            player6: {
                name: "6 OH",
                color: "blue",
                textColor: "white",
                defaultPosition: { x: 50, y: 80 },
                keyframes: [{ x: 50, y: 75, startTime: 1000, duration: 500 }],
            },
            ball: {
                name: "",
                color: "black",
                textColor: "white",
                defaultPosition: { x: 80, y: 105 },
                keyframes: [
                    { x: 50, y: -50, startTime: 1000, duration: 1000 },
                ],
            },
        },
    },
    {
        meta: {
            title: "MB auf 1 - Annahme",
        },
        data: {
            player1: {
                name: "1 Lib",
                color: "black",
                textColor: "white",
                defaultPosition: { x: 80, y: 75 },
                keyframes: [
                    { x: 80, y: 70, startTime: 1000, duration: 500 },
                    { x: 55, y: 80, startTime: 3200, duration: 800 },
                    { x: 50, y: 75, startTime: 4200, duration: 800 },
                ],
            },
            player2: {
                name: "2 S",
                color: "red",
                textColor: "white",
                defaultPosition: { x: 95, y: 10 },
                keyframes: [
                    { x: 65, y: 15, startTime: 1000, duration: 1000 },
                    { x: 40, y: 10, startTime: 3200, duration: 800 },
                    { x: 50, y: 5, startTime: 4200, duration: 800 },
                ],
            },
            player3: {
                name: "3 OH",
                color: "blue",
                textColor: "white",
                defaultPosition: { x: 90, y: 33 },
                keyframes: [
                    { x: 95, y: 40, startTime: 1000, duration: 1000 },
                    { x: 90, y: 5, startTime: 3000, duration: 1000 },
                    { x: 75, y: 20, startTime: 3500, duration: 600 },
                    { x: 80, y: 5, startTime: 4200, duration: 800 },
                ],
            },
            player4: {
                name: "4 MB",
                color: "green",
                textColor: "white",
                defaultPosition: { x: 5, y: 33 },
                keyframes: [
                    { x: 5, y: 40, startTime: 1000, duration: 1000 },
                    { x: 10, y: 10, startTime: 3000, duration: 1000 },
                    { x: 20, y: 5, startTime: 4200, duration: 800 },
                ],
            },
            player5: {
                name: "5 S",
                color: "red",
                textColor: "white",
                defaultPosition: { x: 20, y: 75 },
                keyframes: [
                    { x: 20, y: 70, startTime: 1000, duration: 500 },
                    { x: 10, y: 40, startTime: 3200, duration: 800 },
                    { x: 20, y: 70, startTime: 4200, duration: 800 },
                ],
            },
            player6: {
                name: "6 OH",
                color: "blue",
                textColor: "white",
                defaultPosition: { x: 50, y: 80 },
                keyframes: [
                    { x: 50, y: 75, startTime: 1000, duration: 500 },
                    { x: 50, y: 55, startTime: 2500, duration: 500 },
                    { x: 35, y: 35, startTime: 3200, duration: 800 },
                    { x: 80, y: 70, startTime: 4200, duration: 800 },
                ],
            },
            ball: {
                name: "",
                color: "black",
                textColor: "white",
                defaultPosition: { x: 50, y: -20 },
                keyframes: [
                    { x: 50, y: 70, startTime: 1000, duration: 1000 },
                    { x: 60, y: 15, startTime: 2000, duration: 1000 },
                    { x: 10, y: 5, startTime: 3000, duration: 1000 },
                    { x: 10, y: -100, startTime: 4000, duration: 1000 },
                ],
            },
        },
    },
    {
        meta: {
            title: "Volle Rotation",
        },
        data: {
            player1: {
                name: "S",
                color: "red",
                textColor: "white",
                defaultPosition: { x: 80, y: 110 },
                keyframes: [
                    { x: 80, y: 70, startTime: 1500, duration: 500 },
                    { x: 80, y: 75, startTime: 3000, duration: 500 },

                    { x: 80, y: 70, startTime: 5000, duration: 500 },
                    { x: 55, y: 80, startTime: 7200, duration: 800 },
                    { x: 80, y: 70, startTime: 8200, duration: 800 },

                    { x: 50, y: 85, startTime: 10000, duration: 500 },
                    { x: 20, y: 70, startTime: 12000, duration: 1000 },

                    { x: 50, y: 80, startTime: 14000, duration: 500 },
                    { x: 50, y: 75, startTime: 16000, duration: 500 },
                    { x: 50, y: 55, startTime: 17500, duration: 500 },
                    { x: 35, y: 35, startTime: 18200, duration: 800 },
                    { x: 20, y: 70, startTime: 19200, duration: 800 },

                    { x: 20, y: 75, startTime: 21000, duration: 500 },
                    { x: 20, y: 70, startTime: 23000, duration: 500 },

                    { x: 20, y: 75, startTime: 25000, duration: 500 },
                    { x: 20, y: 70, startTime: 27000, duration: 500 },
                    { x: 10, y: 40, startTime: 29200, duration: 800 },
                    { x: 20, y: 70, startTime: 30200, duration: 800 },

                    { x: 45, y: 5, startTime: 33000, duration: 1000 },
                ],
            },
            player2: {
                name: "OH",
                color: "blue",
                textColor: "white",
                defaultPosition: { x: 60, y: 5 },
                keyframes: [
                    { x: 80, y: 5, startTime: 1000, duration: 1000 },
                    { x: 95, y: 33, startTime: 3000, duration: 1000 },

                    { x: 95, y: 40, startTime: 5000, duration: 1000 },
                    { x: 90, y: 5, startTime: 7000, duration: 1000 },
                    { x: 75, y: 20, startTime: 7500, duration: 600 },
                    { x: 80, y: 5, startTime: 8200, duration: 800 },

                    { x: 80, y: 110, startTime: 10000, duration: 500 },
                    { x: 80, y: 70, startTime: 12500, duration: 500 },

                    { x: 80, y: 75, startTime: 14000, duration: 500 },
                    { x: 80, y: 70, startTime: 16000, duration: 500 },
                    { x: 55, y: 80, startTime: 18200, duration: 800 },
                    { x: 80, y: 70, startTime: 19200, duration: 800 },

                    { x: 50, y: 80, startTime: 21000, duration: 500 },
                    { x: 50, y: 75, startTime: 23000, duration: 500 },

                    { x: 50, y: 80, startTime: 25000, duration: 500 },
                    { x: 50, y: 75, startTime: 27000, duration: 500 },
                    { x: 50, y: 55, startTime: 28500, duration: 500 },
                    { x: 35, y: 35, startTime: 29200, duration: 800 },
                    { x: 80, y: 70, startTime: 30200, duration: 800 },

                    { x: 20, y: 70, startTime: 33000, duration: 500 },
                ],
            },
            player3: {
                name: "MB",
                color: "green",
                textColor: "white",
                defaultPosition: { x: 50, y: 15 },
                keyframes: [
                    { x: 20, y: 5, startTime: 1000, duration: 1000 },
                    { x: 8, y: 33, startTime: 3000, duration: 1000 },

                    { x: 5, y: 40, startTime: 5000, duration: 1000 },
                    { x: 10, y: 10, startTime: 7000, duration: 1000 },
                    { x: 20, y: 5, startTime: 8200, duration: 800 },

                    { x: 60, y: 10, startTime: 10000, duration: 1000 },
                    { x: 80, y: 5, startTime: 12000, duration: 1000 },

                    { x: 95, y: 33, startTime: 14000, duration: 1000 },
                    { x: 95, y: 40, startTime: 16000, duration: 1000 },
                    { x: 90, y: 5, startTime: 18000, duration: 1000 },
                    { x: 75, y: 20, startTime: 18500, duration: 600 },
                    { x: 80, y: 5, startTime: 19200, duration: 800 },

                    { x: 80, y: 110, startTime: 21000, duration: 1000 },
                    { x: 80, y: 70, startTime: 23500, duration: 500 },
                    { x: -30, y: 50, startTime: 25000, duration: 500 },
                ],
            },
            player4: {
                name: "S",
                color: "red",
                textColor: "white",
                defaultPosition: { x: 45, y: 5 },
                keyframes: [
                    { x: 50, y: 5, startTime: 1000, duration: 1000 },
                    { x: 5, y: 10, startTime: 3000, duration: 1000 },

                    { x: 65, y: 15, startTime: 5000, duration: 1000 },
                    { x: 40, y: 10, startTime: 7200, duration: 800 },
                    { x: 50, y: 5, startTime: 8200, duration: 800 },

                    { x: 50, y: 5, startTime: 10000, duration: 1000 },

                    { x: 65, y: 15, startTime: 14000, duration: 800 },
                    { x: 40, y: 10, startTime: 18200, duration: 800 },
                    { x: 50, y: 5, startTime: 19200, duration: 800 },

                    { x: 55, y: 5, startTime: 21000, duration: 1000 },
                    { x: 50, y: 5, startTime: 23000, duration: 1000 },

                    { x: 95, y: 10, startTime: 25000, duration: 1000 },
                    { x: 65, y: 15, startTime: 27000, duration: 1000 },
                    { x: 40, y: 10, startTime: 29200, duration: 800 },
                    { x: 50, y: 5, startTime: 30200, duration: 800 },
                    { x: 50, y: 5, startTime: 30200, duration: 800 },

                    { x: 80, y: 110, startTime: 33000, duration: 500 },
                ],
            },
            player5: {
                name: "OH",
                color: "blue",
                textColor: "white",
                defaultPosition: { x: 20, y: 70 },
                keyframes: [
                    { x: 20, y: 75, startTime: 3000, duration: 500 },

                    { x: 20, y: 70, startTime: 5000, duration: 500 },
                    { x: 10, y: 40, startTime: 7200, duration: 800 },
                    { x: 20, y: 70, startTime: 8200, duration: 800 },

                    { x: 40, y: 10, startTime: 10000, duration: 1000 },
                    { x: 20, y: 5, startTime: 12000, duration: 1000 },

                    { x: 5, y: 33, startTime: 14000, duration: 1000 },
                    { x: 5, y: 40, startTime: 16000, duration: 1000 },
                    { x: 10, y: 10, startTime: 18000, duration: 1000 },
                    { x: 20, y: 5, startTime: 19200, duration: 800 },

                    { x: 50, y: 15, startTime: 21000, duration: 1000 },
                    { x: 80, y: 5, startTime: 23000, duration: 1000 },

                    { x: 90, y: 33, startTime: 25000, duration: 1000 },
                    { x: 95, y: 40, startTime: 27000, duration: 1000 },
                    { x: 90, y: 5, startTime: 29000, duration: 1000 },
                    { x: 75, y: 20, startTime: 29500, duration: 600 },
                    { x: 80, y: 5, startTime: 30200, duration: 800 },

                    { x: 60, y: 5, startTime: 33000, duration: 1000 },
                ],
            },
            player6: {
                name: "MB",
                color: "green",
                textColor: "white",
                defaultPosition: { x: -30, y: 50 },
                keyframes: [
                    { x: 40, y: 5, startTime: 21000, duration: 1000 },
                    { x: 20, y: 5, startTime: 23000, duration: 1000 },

                    { x: 5, y: 33, startTime: 25000, duration: 1000 },
                    { x: 5, y: 40, startTime: 27000, duration: 1000 },
                    { x: 10, y: 10, startTime: 29000, duration: 1000 },
                    { x: 20, y: 5, startTime: 30200, duration: 800 },

                    { x: 50, y: 15, startTime: 33000, duration: 1000 },
                ],
            },
            player7: {
                name: "Lib",
                color: "black",
                textColor: "white",
                defaultPosition: { x: 50, y: 75 },
                keyframes: [
                    { x: 50, y: 80, startTime: 3000, duration: 500 },

                    { x: 50, y: 75, startTime: 5000, duration: 500 },
                    { x: 50, y: 55, startTime: 6500, duration: 500 },
                    { x: 35, y: 35, startTime: 7200, duration: 800 },
                    { x: 50, y: 75, startTime: 8200, duration: 800 },

                    { x: 45, y: 75, startTime: 10000, duration: 500 },
                    { x: 50, y: 75, startTime: 12000, duration: 1000 },

                    { x: 20, y: 75, startTime: 14000, duration: 500 },
                    { x: 20, y: 70, startTime: 16000, duration: 500 },
                    { x: 10, y: 40, startTime: 18200, duration: 800 },
                    { x: 50, y: 75, startTime: 19200, duration: 800 },

                    { x: -30, y: 50, startTime: 21000, duration: 800 },

                    { x: 80, y: 75, startTime: 25000, duration: 500 },
                    { x: 80, y: 70, startTime: 27000, duration: 500 },
                    { x: 55, y: 80, startTime: 29200, duration: 800 },
                    { x: 50, y: 75, startTime: 30200, duration: 800 },

                    { x: 50, y: 75, startTime: 33000, duration: 500 },
                ],
            },
            ball: {
                name: "",
                color: "black",
                textColor: "white",
                defaultPosition: { x: 80, y: 105 },
                keyframes: [
                    { x: 50, y: -50, startTime: 1000, duration: 1000 },
                    { x: 50, y: -20, startTime: 3000, duration: 1000 },
                    { x: 50, y: 70, startTime: 5000, duration: 1000 },
                    { x: 60, y: 15, startTime: 6000, duration: 1000 },
                    { x: 10, y: 5, startTime: 7000, duration: 1000 },
                    { x: 10, y: -100, startTime: 8000, duration: 1000 },
                    { x: 80, y: 105, startTime: 10000, duration: 1000 },
                    { x: 50, y: -50, startTime: 12000, duration: 1000 },
                    { x: 50, y: -20, startTime: 14000, duration: 1000 },
                    { x: 50, y: 70, startTime: 16000, duration: 1000 },
                    { x: 60, y: 15, startTime: 17000, duration: 1000 },
                    { x: 10, y: 5, startTime: 18000, duration: 1000 },
                    { x: 10, y: -100, startTime: 19000, duration: 1000 },
                    { x: 80, y: 105, startTime: 21000, duration: 1000 },
                    { x: 50, y: -50, startTime: 23000, duration: 1000 },
                    { x: 50, y: -20, startTime: 25000, duration: 1000 },
                    { x: 50, y: 70, startTime: 27000, duration: 1000 },
                    { x: 60, y: 15, startTime: 28000, duration: 1000 },
                    { x: 10, y: 5, startTime: 29000, duration: 1000 },
                    { x: 10, y: -100, startTime: 30000, duration: 1000 },
                    { x: 80, y: 105, startTime: 33000, duration: 1000 },
                ],
            },
        },
    },
];

export default data;
