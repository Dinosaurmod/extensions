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
                "id": "dinos",
                "name": "Dinosaurs",
                "color1": "#00ff04",
                "blocks": [{
                    "opcode": "block_eea33485131cc3d9",
                    "text": "are dinosaurs cool?",
                    "blockType": "Boolean",
                    "arguments": {}
                }, {
                    "opcode": "block_369faeabf8e2cdbc",
                    "text": "get info about t-rex",
                    "blockType": "reporter",
                    "arguments": {}
                }]
            }
        }
        async block_eea33485131cc3d9(args) {
            return (("true"))
        }
        async block_369faeabf8e2cdbc(args) {
            return (("The T‑Rex (Tyrannosaurus rex) is a large carnivorous theropod dinosaur that lived in western North America during the Late Cretaceous period, about 68–66 million years ago, and is known for its massive skull, powerful bite, and status as the “king of the tyrant lizards.”"))
        }
    }

    let extension = new Extension();
    // code compiled from extforge

    Scratch.extensions.register(extension);
})(Scratch);
