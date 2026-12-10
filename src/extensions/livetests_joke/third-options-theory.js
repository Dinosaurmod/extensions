(function(Scratch) {
    const variables = {};

    const flansh = 'data:image/svg+xml,%3Csvg%20version%3D%221.1%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20xmlns%3Axlink%3D%22http%3A%2F%2Fwww.w3.org%2F1999%2Fxlink%22%20width%3D%2212.375%22%20height%3D%2212.375%22%20viewBox%3D%220%2C0%2C12.375%2C12.375%22%3E%3Cg%20transform%3D%22translate%28-233.8125%2C-173.8125%29%22%3E%3Cg%20stroke%3D%22none%22%20stroke-miterlimit%3D%2210%22%3E%3Cpath%20d%3D%22M233.8125%2C186.1875v-12.375h12.375v12.375z%22%20fill-opacity%3D%220.00392%22%20fill%3D%22%23000000%22%20stroke-width%3D%220%22%2F%3E%3Cpath%20d%3D%22M242.07665%2C176.32588c0.32709%2C-0.40513%200.90274%2C-0.47574%201.30787%2C-0.14865c0.40513%2C0.32709%200.45744%2C0.90469%200.13035%2C1.30982c-0.31891%2C0.395%20-0.89456%2C0.46562%20-1.29969%2C0.13853c-0.40513%2C-0.32709%20-0.45745%2C-0.9047%20-0.13853%2C-1.2997zM236.47794%2C182.64685c0.32709%2C-0.40513%200.90275%2C-0.47575%201.30788%2C-0.14866c0.40513%2C0.32709%200.45744%2C0.9047%200.13035%2C1.30983c-0.31892%2C0.395%20-0.89457%2C0.46561%20-1.2997%2C0.13852c-0.40513%2C-0.32709%20-0.45745%2C-0.90469%20-0.13853%2C-1.29969z%22%20fill%3D%22%23ffffff%22%20stroke-width%3D%220.5%22%2F%3E%3Cpath%20d%3D%22M240.61%2C180.52v4.48h-1.22v-4.48h-4.12v-1.14h4.12v-4.38h1.22v4.38h4.12v1.14z%22%20fill%3D%22%23ffffff%22%20stroke-width%3D%220.5%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E%3C%21--rotationCenter%3A6.1875%3A6.1875--%3E';
    const vetorix = 'data:image/svg+xml,%3Csvg%20version%3D%221.1%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20xmlns%3Axlink%3D%22http%3A%2F%2Fwww.w3.org%2F1999%2Fxlink%22%20width%3D%2212.375%22%20height%3D%2212.375%22%20viewBox%3D%220%2C0%2C12.375%2C12.375%22%3E%3Cg%20transform%3D%22translate%28-233.8125%2C-173.8125%29%22%3E%3Cg%20stroke%3D%22none%22%20stroke-miterlimit%3D%2210%22%3E%3Cpath%20d%3D%22M233.8125%2C186.1875v-12.375h12.375v12.375z%22%20fill-opacity%3D%220.00392%22%20fill%3D%22%23000000%22%20stroke-width%3D%220%22%2F%3E%3Cpath%20d%3D%22M236.7607%2C177.9196l-0.48841%2C-0.08466l0.71633%2C-0.93123l0.63818%2C0.93123l-0.46236%2C0.08466v0.23443h1.58895v-0.23443l-0.49492%2C-0.09117l-0.90518%2C-1.2959l0.93123%2C-1.14613l0.38421%2C-0.07163v-0.25397h-1.21776v0.25397l0.4298%2C0.08465l-0.69679%2C0.89216l-0.62516%2C-0.90519l0.39724%2C-0.07163v-0.25397h-1.45219v0.25397l0.44933%2C0.07163l0.87261%2C1.27637l-0.95076%2C1.17869l-0.41678%2C0.07815v0.23443h1.30241z%22%20fill%3D%22%23ffffff%22%20stroke-width%3D%220.5%22%2F%3E%3Cpath%20d%3D%22M235.96479%2C185.66648c0.53399%2C0%200.89866%2C-0.48841%201.33497%2C-1.64104l1.04845%2C-2.76763l0.35165%2C-0.07164v-0.23443h-1.26985v0.23443l0.56655%2C0.07815l-0.80098%2C2.21411l-0.81401%2C-2.22062l0.57307%2C-0.06512v-0.24095h-1.5629v0.23443l0.35817%2C0.0521l1.17869%2C2.97602l-0.02605%2C0.07815c-0.12373%2C0.35165%20-0.31258%2C0.70331%20-0.58609%2C0.93774l-0.03256%2C-0.03256c-0.17583%2C-0.18234%20-0.31258%2C-0.24746%20-0.48189%2C-0.24746c-0.20188%2C0%20-0.39073%2C0.09769%20-0.43631%2C0.28654c0%2C0.25397%200.27352%2C0.42979%200.59912%2C0.42979z%22%20fill%3D%22%23ffffff%22%20stroke-width%3D%220.5%22%2F%3E%3Cpath%20d%3D%22M244.08415%2C177.97598c-0.40375%2C0%20-0.84656%2C0.24095%20-1.16566%2C0.5926l-0.05209%2C-0.52748l-0.09768%2C-0.06512l-0.91169%2C0.39723v0.22793l0.51445%2C0.05861c0.01302%2C0.26048%200.01953%2C0.45585%200.01953%2C0.81401v0.31258c0%2C0.29304%20-0.0065%2C0.71633%20-0.01302%2C1.04193l-0.4819%2C0.09117v0.23444h1.5108v-0.23444l-0.44933%2C-0.09117c-0.00652%2C-0.3256%20-0.01302%2C-0.75539%20-0.01302%2C-1.04193v-0.95077c0.33211%2C-0.27351%200.58609%2C-0.39073%200.88565%2C-0.39073c0.38422%2C0%200.5405%2C0.18886%200.5405%2C0.78797v0.55353c0%2C0.29955%20-0.00651%2C0.72283%20-0.01302%2C1.04193l-0.48189%2C0.09117v0.23444h1.5108v-0.23444l-0.45585%2C-0.09117c-0.00652%2C-0.3256%20-0.01302%2C-0.74237%20-0.01302%2C-1.04193v-0.60562c0%2C-0.85308%20-0.27352%2C-1.20474%20-0.83355%2C-1.20474z%22%20fill%3D%22%23ffffff%22%20stroke-width%3D%220.5%22%2F%3E%3Cpath%20d%3D%22M234.2498%2C179.98859c0%2C0%203.40147%2C0%204.79886%2C0c0.57355%2C0%201.16119%2C0.52262%201.16119%2C0.52262v-1.80411c0%2C0%20-0.63989%2C0.52263%20-1.21345%2C0.52263c-1.39739%2C0%20-4.7466%2C0%20-4.7466%2C0z%22%20fill%3D%22%23ffffff%22%20stroke-width%3D%220.5%22%2F%3E%3Cpath%20d%3D%22M240.57224%2C179.67901c0%2C-0.71346%200.70106%2C-1.82211%202.53767%2C-2.37668l-0.42089%2C-0.44168c-2.28251%2C0.58859%20-2.89675%2C2.00234%20-2.89675%2C2.81835c0%2C0.81601%200.61424%2C2.13342%202.89675%2C2.72201l0.42089%2C-0.5095c-1.98378%2C-0.41892%20-2.53767%2C-1.49905%20-2.53767%2C-2.21251z%22%20fill%3D%22%23ffffff%22%20stroke-width%3D%220.5%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E%3C%21--rotationCenter%3A6.1875%3A6.1875--%3E';
    const vodee = 'data:image/svg+xml,%3Csvg%20version%3D%221.1%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20xmlns%3Axlink%3D%22http%3A%2F%2Fwww.w3.org%2F1999%2Fxlink%22%20width%3D%2212.375%22%20height%3D%2212.375%22%20viewBox%3D%220%2C0%2C12.375%2C12.375%22%3E%3Cg%20transform%3D%22translate%28-233.8125%2C-173.8125%29%22%3E%3Cg%20stroke%3D%22none%22%20stroke-miterlimit%3D%2210%22%3E%3Cpath%20d%3D%22M233.8125%2C186.1875v-12.375h12.375v12.375z%22%20fill-opacity%3D%220.00392%22%20fill%3D%22%23000000%22%20stroke-width%3D%220%22%2F%3E%3Cpath%20d%3D%22M241.40918%2C184.77725h-1.30241v-0.23443l0.41678%2C-0.07815l0.95076%2C-1.17869l-0.87261%2C-1.27637l-0.44933%2C-0.07163v-0.25397h1.45219v0.25397l-0.39724%2C0.07163l0.62516%2C0.90519l0.69679%2C-0.89216l-0.4298%2C-0.08465v-0.25397h1.21776v0.25397l-0.38421%2C0.07163l-0.93123%2C1.14613l0.90518%2C1.2959l0.49492%2C0.09117v0.23443h-1.58895v-0.23443l0.46236%2C-0.08466l-0.63818%2C-0.93123l-0.71633%2C0.93123l0.48841%2C0.08466z%22%20fill%3D%22%23ffffff%22%20stroke-width%3D%220.5%22%2F%3E%3Cpath%20d%3D%22M236.67582%2C179.16471c-0.3256%2C0%20-0.59912%2C-0.17582%20-0.59912%2C-0.42979c0.04558%2C-0.18885%200.23443%2C-0.28654%200.43631%2C-0.28654c0.16931%2C0%200.30606%2C0.06512%200.48189%2C0.24746l0.03256%2C0.03256c0.27351%2C-0.23443%200.46236%2C-0.58609%200.58609%2C-0.93774l0.02605%2C-0.07815l-1.17869%2C-2.97602l-0.35817%2C-0.0521v-0.23443h1.5629v0.24095l-0.57307%2C0.06512l0.81401%2C2.22062l0.80098%2C-2.21411l-0.56655%2C-0.07815v-0.23443h1.26985v0.23443l-0.35165%2C0.07164l-1.04845%2C2.76763c-0.43631%2C1.15263%20-0.80098%2C1.64104%20-1.33497%2C1.64104z%22%20fill%3D%22%23ffffff%22%20stroke-width%3D%220.5%22%2F%3E%3Cpath%20d%3D%22M239.3161%2C185.55004v-5.40923l-0.73461%2C0v5.40923z%22%20fill%3D%22%23ffffff%22%20stroke-width%3D%220.5%22%2F%3E%3Cpath%20d%3D%22M238.85652%2C180.82403l5.06677%2C-1.89409l-0.25723%2C-0.68811l-5.06677%2C1.89409z%22%20fill%3D%22%23ffffff%22%20stroke-width%3D%220.5%22%2F%3E%3Cpath%20d%3D%22M238.41902%2C179.57403l5.06678%2C-1.89409l-0.25723%2C-0.68811l-5.06678%2C1.89409z%22%20fill%3D%22%23ffffff%22%20stroke-width%3D%220.5%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E%3C%21--rotationCenter%3A6.1875%3A6.1875--%3E';

    class TotNumbers {
        constructor() {
            this.positiveSymbol = "+";
            this.negativeSymbol = "-";
            this.pleccativeSymbol = "|";
            this.zeroSymbol = "";
            this.validTypes = ["positive", "negative", "pleccative", "zero"];
        }
        getRandomArbitrary(min, max) {
            return Math.random() * (max - min) + min;
        }
        assignSymbolToType(Type) {
            if (Type == this.validTypes[0]) {
                return this.positiveSymbol;
            } else if (Type == this.validTypes[1]) {
                return this.negativeSymbol;
            } else if (Type == this.validTypes[2]) {
                return this.pleccativeSymbol;
            } else if (Type == this.validTypes[3]) {
                return this.zeroSymbol;
            } else {
                return this.positiveSymbol;
            }
        }
        detectType(Num) {
            let newNum = this.convertIntoTot(Num);
            if (newNum.startsWith(this.positiveSymbol)) {
                return this.validTypes[0];
            } else if (newNum.startsWith(this.negativeSymbol)) {
                return this.validTypes[1];
            } else if (newNum.startsWith(this.pleccativeSymbol)) {
                return this.validTypes[2];
            } else if (newNum === "0") {
                return this.validTypes[3];
            }
            return this.validTypes[0];
        }
        convertIntoTot(Num) {
            let newNum;
            if (typeof Num == "number") {
                newNum = (Num > 0 ? this.positiveSymbol : "") + String(Num);
            } else if (typeof Num == "string") {
                if (Num === "0" ||
                    Num.startsWith(this.positiveSymbol) || 
                    Num.startsWith(this.negativeSymbol) || 
                    Num.startsWith(this.pleccativeSymbol)
                ) {
                    newNum = this.positiveSymbol + Num
                } else {
                    newNum = Num;
                };
            } else if (typeof Num == "boolean") {
                if (!!Num) {
                    newNum = this.positiveSymbol + String(1);
                } else {
                    newNum = String(0);
                }
            } else {
                console.error("invalid type for Num: ", Num)
            }
            return newNum;
        }
        convertTotIntoNumber(Tot, forcePositive = false) {
            let newTot = this.convertIntoTot(Tot);
            // pleccative doesn't actually exist in normal numbers so turn it into positive
            if (newTot !== "0" || newTot.startsWith(this.positiveSymbol) || newTot.startsWith(this.pleccativeSymbol) || forcePositive && newTot.startsWith(this.negativeSymbol)) {
                return Number(newTot.slice(1));
            } else {
                return Number(newTot);
            }
        }
        randomNumber(x, y, allTypes = false) {
            let newX = this.convertIntoTot(x);
            let newY = this.convertIntoTot(y);
            if (!!allTypes) {
                let symbol;
                if (Math.floor(Math.random() * 3) === 0) {
                    symbol = this.positiveSymbol;
                } else if (Math.floor(Math.random() * 3) === 1) {
                    symbol = this.negativeSymbol;
                } else {
                    symbol = this.pleccativeSymbol;
                }
                // W.I.P
            } else {
                let symbol;
                let chosenNumber;
                if (this.detectType(newX) === this.detectType(newY)) {
                    symbol = this.assignSymbolToType(this.detectType(newX))
                    chosenNumber = this.getRandomArbitrary(this.convertTotIntoNumber(newX, true), this.convertTotIntoNumber(newY, true));
                } else if (this.detectType(newX) === this.validTypes[3] || this.detectType(newY) === this.validTypes[3]) {
                    symbol = this.detectType(newX) !== this.validTypes[3] ?
                        this.assignSymbolToType(this.detectType(newX)) :
                            this.detectType(newY) !== this.validTypes[3] ?
                            this.assignSymbolToType(this.detectType(newY)) :
                            this.zeroSymbol;
                } else {
                    let symbol;
                    if (Math.floor(Math.random() * 2) === 0) {
                        symbol = this.assignSymbolToType(this.detectType(newX));
                        chosenNumber = Math.floor(Math.random() * this.convertTotIntoNumber(newX, true)) + 1;
                    } else if (Math.floor(Math.random() * 2) === 1) {
                        symbol = this.assignSymbolToType(this.detectType(newY));
                        chosenNumber = Math.floor(Math.random() * this.convertTotIntoNumber(newY, true)) + 1;
                    }
                }
                return String(symbol) + String(chosenNumber);
            }
        }
    }

    class Extension {
        constructor () {
            this.NumberSystem = new TotNumbers();
        }
        getInfo() {
            return {
                id: "sicnorp",
                name: "Third Options Theory",
                color1: "#999999",
                color2: "#777777",
                color3: "#555555",
                blocks: [
                    {
                        blockType: "label",
                        text: "Flansh",
                    },
                    {
                        opcode: 'flansh',
                        blockType: Scratch.BlockType.REPORTER,
                        text: '[X] [FLANSH] [Y]',
                        extensions: ['colours_operators'],
                        arguments: {
                            X: {
                                type: Scratch.ArgumentType.NUMBER,
                                defaultValue: "6",
                            },
                            FLANSH: {
                                type: Scratch.ArgumentType.IMAGE,
                                dataURI: flansh
                            },
                            Y: {
                                type: Scratch.ArgumentType.NUMBER,
                                defaultValue: "3",
                            }
                        }
                    },
                    {
                        blockType: "label",
                        text: "Vetorix",
                    },
                    {
                        opcode: 'vetorix',
                        blockType: Scratch.BlockType.REPORTER,
                        text: '[VETORIX] x: [X] y: [Y] n: [N]',
                        extensions: ['colours_operators'],
                        arguments: {
                            VETORIX: {
                                type: Scratch.ArgumentType.IMAGE,
                                dataURI: vetorix
                            },
                            X: {
                                type: Scratch.ArgumentType.NUMBER,
                                defaultValue: "3",
                            },
                            Y: {
                                type: Scratch.ArgumentType.NUMBER,
                                defaultValue: "4",
                            },
                            N: {
                                type: Scratch.ArgumentType.NUMBER,
                                defaultValue: "2",
                            }
                        }
                    },
                    {
                        blockType: "label",
                        text: "Vodee",
                    },
                    {
                        opcode: 'vodee',
                        blockType: Scratch.BlockType.REPORTER,
                        text: '[VODEE] x: [X] y: [Y]',
                        extensions: ['colours_operators'],
                        arguments: {
                            VODEE: {
                                type: Scratch.ArgumentType.IMAGE,
                                dataURI: vodee
                            },
                            X: {
                                type: Scratch.ArgumentType.NUMBER,
                                defaultValue: "5",
                            },
                            Y: {
                                type: Scratch.ArgumentType.NUMBER,
                                defaultValue: "3",
                            }
                        }
                    },
                    {
                        blockType: "label",
                        text: "TEST",
                    },
                    {
                        opcode: 'randomNumber',
                        blockType: Scratch.BlockType.REPORTER,
                        text: 'pick random [X] to [Y]',
                        extensions: ['colours_operators'],
                        arguments: {
                            X: {
                                type: Scratch.ArgumentType.NUMBER,
                                defaultValue: "1",
                            },
                            Y: {
                                type: Scratch.ArgumentType.NUMBER,
                                defaultValue: "10",
                            }
                        }
                    },
                ]
            }
        }
        flansh(args) {
            let X = args.X;
            let Y = args.Y;
            return X / Y + Y
        }
        vetorix(args) {
            let X = args.X;
            let Y = args.Y;
            let N = args.N;

            let vetorix1 = X / Y;
            for (let i = 1; i < N; i++) {
                vetorix1 = X / vetorix1
            };
            return vetorix1;
        }
        vodee(args) {
            let X = args.X;
            let Y = args.Y;

            let vodee1 = X;
            let temp = 0;
            for (let i = 1; i < Y; i++) {
                temp = 0;
                for (let j = 1; j < (i + 2); j++) {
                    temp += X * j;
                };
                vodee1 += temp;
            };
            return vodee1;
        }
        randomNumber(args) {
            let X = args.X;
            let Y = args.Y;

            return this.NumberSystem.randomNumber(X, Y);
        }
    }

    // 'extensions' reimplementation by Xeltalliv:
    // https://github.com/Xeltalliv/extensions/blob/examples/examples/extension-colors.js
    // Adding support for 'extensions' block argument
    const runtime = Scratch.vm.runtime;
    const cbfsb = runtime._convertBlockForScratchBlocks.bind(runtime);
    runtime._convertBlockForScratchBlocks = function(blockInfo, categoryInfo) {
        const res = cbfsb(blockInfo, categoryInfo);
        if (blockInfo.extensions) {
        if (!res.json.extensions) res.json.extensions = [];
        res.json.extensions.push(...blockInfo.extensions);
        }
        return res;
    }
    Scratch.extensions.register(new Extension());
})(Scratch);