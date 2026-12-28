/*
   Created with ExtForge
   https://jwklong.github.io/extforge
*/
(async function(Scratch) {
    const variables = {};


    if (!Scratch.extensions.unsandboxed) {
        alert("This extension needs to be unsandboxed to run!")
        return
    }

    const ExtForge = {
        Broadcasts: new function() {
            this.raw_ = {};
            this.register = (name, blocks) => {
                this.raw_[name] = blocks;
            };
            this.execute = async (name) => {
                if (this.raw_[name]) {
                    await this.raw_[name]();
                };
            };
        },

        Variables: new function() {
            this.raw_ = {};
            this.set = (name, value) => {
                this.raw_[name] = value;
            };
            this.get = (name) => {
                return this.raw_[name] ?? null;
            }
        },

        Vector: class {
            constructor(x, y) {
                this.x = x;
                this.y = y;
            }

            static from(v) {
                if (v instanceof ExtForge.Vector) return v
                if (v instanceof Array) return new ExtForge.Vector(Number(v[0]), Number(v[1]))
                if (v instanceof Object) return new ExtForge.Vector(Number(v.x), Number(v.y))
                return new ExtForge.Vector()
            }

            add(v) {
                return new Vector(this.x + v.x, this.y + v.y);
            }

            set(x, y) {
                return new Vector(x ?? this.x, y ?? this.y)
            }
        },

        Utils: {
            setList: (list, index, value) => {
                [...list][index] = value;
                return list;
            },
            lists_foreach: {
                index: [0],
                value: [null],
                depth: 0
            },
            countString: (x, y) => {
                return y.length == 0 ? 0 : x.split(y).length - 1
            }
        }
    }

    class Extension {
        getInfo() {
            return {
                "id": "Alerts",
                "name": "Alerts",
                "color1": "#fefb41",
                "blocks": [{
                    "opcode": "block_33586b7976c8d5c1",
                    "text": "show alert [9f5ac7ae291491d9]",
                    "blockType": "command",
                    "arguments": {
                        "9f5ac7ae291491d9": {
                            "type": "string",
                            "defaultValue": "Hello"
                        }
                    }
                }, {
                    "opcode": "block_bbcc9f53e028450f",
                    "text": "Ask [5ab3d542e80f6169]",
                    "blockType": "reporter",
                    "arguments": {
                        "5ab3d542e80f6169": {
                            "type": "string",
                            "defaultValue": "Hello"
                        }
                    }
                }, {
                    "opcode": "block_9d087736aeda5173",
                    "text": "Answer ",
                    "blockType": "reporter",
                    "arguments": {}
                }]
            }
        }
        async block_33586b7976c8d5c1(args) {
            eval(String.prototype.concat(String("alert(\""), String.prototype.concat(args["9f5ac7ae291491d9"], String("\")"))))
        }
        async block_bbcc9f53e028450f(args) {
            ExtForge.Variables.set("Last answer ", eval(String.prototype.concat(String("prompt(\""), String.prototype.concat(args["5ab3d542e80f6169"], String("\")")))))
        }
        async block_9d087736aeda5173(args) {
            return (ExtForge.Variables.get("Last answer "))
        }
    }

    let extension = new Extension();
    // code compiled from extforge

    Scratch.extensions.register(extension);
})(Scratch);