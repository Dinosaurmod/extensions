(function(Scratch) {
    const variables = {};

    const flansh = 'data:image/svg+xml,%3Csvg%20version%3D%221.1%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20xmlns%3Axlink%3D%22http%3A%2F%2Fwww.w3.org%2F1999%2Fxlink%22%20width%3D%2212.375%22%20height%3D%2212.375%22%20viewBox%3D%220%2C0%2C12.375%2C12.375%22%3E%3Cg%20transform%3D%22translate%28-233.8125%2C-173.8125%29%22%3E%3Cg%20stroke%3D%22none%22%20stroke-miterlimit%3D%2210%22%3E%3Cpath%20d%3D%22M233.8125%2C186.1875v-12.375h12.375v12.375z%22%20fill-opacity%3D%220.00392%22%20fill%3D%22%23000000%22%20stroke-width%3D%220%22%2F%3E%3Cpath%20d%3D%22M242.07665%2C176.32588c0.32709%2C-0.40513%200.90274%2C-0.47574%201.30787%2C-0.14865c0.40513%2C0.32709%200.45744%2C0.90469%200.13035%2C1.30982c-0.31891%2C0.395%20-0.89456%2C0.46562%20-1.29969%2C0.13853c-0.40513%2C-0.32709%20-0.45745%2C-0.9047%20-0.13853%2C-1.2997zM236.47794%2C182.64685c0.32709%2C-0.40513%200.90275%2C-0.47575%201.30788%2C-0.14866c0.40513%2C0.32709%200.45744%2C0.9047%200.13035%2C1.30983c-0.31892%2C0.395%20-0.89457%2C0.46561%20-1.2997%2C0.13852c-0.40513%2C-0.32709%20-0.45745%2C-0.90469%20-0.13853%2C-1.29969z%22%20fill%3D%22%23ffffff%22%20stroke-width%3D%220.5%22%2F%3E%3Cpath%20d%3D%22M240.61%2C180.52v4.48h-1.22v-4.48h-4.12v-1.14h4.12v-4.38h1.22v4.38h4.12v1.14z%22%20fill%3D%22%23ffffff%22%20stroke-width%3D%220.5%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E%3C%21--rotationCenter%3A6.1875%3A6.1875--%3E';
    const velorix = 'data:image/svg+xml,%3Csvg%20version%3D%221.1%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20xmlns%3Axlink%3D%22http%3A%2F%2Fwww.w3.org%2F1999%2Fxlink%22%20width%3D%2212.375%22%20height%3D%2212.375%22%20viewBox%3D%220%2C0%2C12.375%2C12.375%22%3E%3Cg%20transform%3D%22translate%28-233.8125%2C-173.8125%29%22%3E%3Cg%20stroke%3D%22none%22%20stroke-miterlimit%3D%2210%22%3E%3Cpath%20d%3D%22M233.8125%2C186.1875v-12.375h12.375v12.375z%22%20fill-opacity%3D%220.00392%22%20fill%3D%22%23000000%22%20stroke-width%3D%220%22%2F%3E%3Cpath%20d%3D%22M236.7607%2C177.9196l-0.48841%2C-0.08466l0.71633%2C-0.93123l0.63818%2C0.93123l-0.46236%2C0.08466v0.23443h1.58895v-0.23443l-0.49492%2C-0.09117l-0.90518%2C-1.2959l0.93123%2C-1.14613l0.38421%2C-0.07163v-0.25397h-1.21776v0.25397l0.4298%2C0.08465l-0.69679%2C0.89216l-0.62516%2C-0.90519l0.39724%2C-0.07163v-0.25397h-1.45219v0.25397l0.44933%2C0.07163l0.87261%2C1.27637l-0.95076%2C1.17869l-0.41678%2C0.07815v0.23443h1.30241z%22%20fill%3D%22%23ffffff%22%20stroke-width%3D%220.5%22%2F%3E%3Cpath%20d%3D%22M235.96479%2C185.66648c0.53399%2C0%200.89866%2C-0.48841%201.33497%2C-1.64104l1.04845%2C-2.76763l0.35165%2C-0.07164v-0.23443h-1.26985v0.23443l0.56655%2C0.07815l-0.80098%2C2.21411l-0.81401%2C-2.22062l0.57307%2C-0.06512v-0.24095h-1.5629v0.23443l0.35817%2C0.0521l1.17869%2C2.97602l-0.02605%2C0.07815c-0.12373%2C0.35165%20-0.31258%2C0.70331%20-0.58609%2C0.93774l-0.03256%2C-0.03256c-0.17583%2C-0.18234%20-0.31258%2C-0.24746%20-0.48189%2C-0.24746c-0.20188%2C0%20-0.39073%2C0.09769%20-0.43631%2C0.28654c0%2C0.25397%200.27352%2C0.42979%200.59912%2C0.42979z%22%20fill%3D%22%23ffffff%22%20stroke-width%3D%220.5%22%2F%3E%3Cpath%20d%3D%22M244.08415%2C177.97598c-0.40375%2C0%20-0.84656%2C0.24095%20-1.16566%2C0.5926l-0.05209%2C-0.52748l-0.09768%2C-0.06512l-0.91169%2C0.39723v0.22793l0.51445%2C0.05861c0.01302%2C0.26048%200.01953%2C0.45585%200.01953%2C0.81401v0.31258c0%2C0.29304%20-0.0065%2C0.71633%20-0.01302%2C1.04193l-0.4819%2C0.09117v0.23444h1.5108v-0.23444l-0.44933%2C-0.09117c-0.00652%2C-0.3256%20-0.01302%2C-0.75539%20-0.01302%2C-1.04193v-0.95077c0.33211%2C-0.27351%200.58609%2C-0.39073%200.88565%2C-0.39073c0.38422%2C0%200.5405%2C0.18886%200.5405%2C0.78797v0.55353c0%2C0.29955%20-0.00651%2C0.72283%20-0.01302%2C1.04193l-0.48189%2C0.09117v0.23444h1.5108v-0.23444l-0.45585%2C-0.09117c-0.00652%2C-0.3256%20-0.01302%2C-0.74237%20-0.01302%2C-1.04193v-0.60562c0%2C-0.85308%20-0.27352%2C-1.20474%20-0.83355%2C-1.20474z%22%20fill%3D%22%23ffffff%22%20stroke-width%3D%220.5%22%2F%3E%3Cpath%20d%3D%22M234.2498%2C179.98859c0%2C0%203.40147%2C0%204.79886%2C0c0.57355%2C0%201.16119%2C0.52262%201.16119%2C0.52262v-1.80411c0%2C0%20-0.63989%2C0.52263%20-1.21345%2C0.52263c-1.39739%2C0%20-4.7466%2C0%20-4.7466%2C0z%22%20fill%3D%22%23ffffff%22%20stroke-width%3D%220.5%22%2F%3E%3Cpath%20d%3D%22M240.57224%2C179.67901c0%2C-0.71346%200.70106%2C-1.82211%202.53767%2C-2.37668l-0.42089%2C-0.44168c-2.28251%2C0.58859%20-2.89675%2C2.00234%20-2.89675%2C2.81835c0%2C0.81601%200.61424%2C2.13342%202.89675%2C2.72201l0.42089%2C-0.5095c-1.98378%2C-0.41892%20-2.53767%2C-1.49905%20-2.53767%2C-2.21251z%22%20fill%3D%22%23ffffff%22%20stroke-width%3D%220.5%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E%3C%21--rotationCenter%3A6.1875%3A6.1875--%3E';
    const vodee = 'data:image/svg+xml,%3Csvg%20version%3D%221.1%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20xmlns%3Axlink%3D%22http%3A%2F%2Fwww.w3.org%2F1999%2Fxlink%22%20width%3D%2212.375%22%20height%3D%2212.375%22%20viewBox%3D%220%2C0%2C12.375%2C12.375%22%3E%3Cg%20transform%3D%22translate%28-233.8125%2C-173.8125%29%22%3E%3Cg%20stroke%3D%22none%22%20stroke-miterlimit%3D%2210%22%3E%3Cpath%20d%3D%22M233.8125%2C186.1875v-12.375h12.375v12.375z%22%20fill-opacity%3D%220.00392%22%20fill%3D%22%23000000%22%20stroke-width%3D%220%22%2F%3E%3Cpath%20d%3D%22M241.40918%2C184.77725h-1.30241v-0.23443l0.41678%2C-0.07815l0.95076%2C-1.17869l-0.87261%2C-1.27637l-0.44933%2C-0.07163v-0.25397h1.45219v0.25397l-0.39724%2C0.07163l0.62516%2C0.90519l0.69679%2C-0.89216l-0.4298%2C-0.08465v-0.25397h1.21776v0.25397l-0.38421%2C0.07163l-0.93123%2C1.14613l0.90518%2C1.2959l0.49492%2C0.09117v0.23443h-1.58895v-0.23443l0.46236%2C-0.08466l-0.63818%2C-0.93123l-0.71633%2C0.93123l0.48841%2C0.08466z%22%20fill%3D%22%23ffffff%22%20stroke-width%3D%220.5%22%2F%3E%3Cpath%20d%3D%22M236.67582%2C179.16471c-0.3256%2C0%20-0.59912%2C-0.17582%20-0.59912%2C-0.42979c0.04558%2C-0.18885%200.23443%2C-0.28654%200.43631%2C-0.28654c0.16931%2C0%200.30606%2C0.06512%200.48189%2C0.24746l0.03256%2C0.03256c0.27351%2C-0.23443%200.46236%2C-0.58609%200.58609%2C-0.93774l0.02605%2C-0.07815l-1.17869%2C-2.97602l-0.35817%2C-0.0521v-0.23443h1.5629v0.24095l-0.57307%2C0.06512l0.81401%2C2.22062l0.80098%2C-2.21411l-0.56655%2C-0.07815v-0.23443h1.26985v0.23443l-0.35165%2C0.07164l-1.04845%2C2.76763c-0.43631%2C1.15263%20-0.80098%2C1.64104%20-1.33497%2C1.64104z%22%20fill%3D%22%23ffffff%22%20stroke-width%3D%220.5%22%2F%3E%3Cpath%20d%3D%22M239.3161%2C185.55004v-5.40923l-0.73461%2C0v5.40923z%22%20fill%3D%22%23ffffff%22%20stroke-width%3D%220.5%22%2F%3E%3Cpath%20d%3D%22M238.85652%2C180.82403l5.06677%2C-1.89409l-0.25723%2C-0.68811l-5.06677%2C1.89409z%22%20fill%3D%22%23ffffff%22%20stroke-width%3D%220.5%22%2F%3E%3Cpath%20d%3D%22M238.41902%2C179.57403l5.06678%2C-1.89409l-0.25723%2C-0.68811l-5.06678%2C1.89409z%22%20fill%3D%22%23ffffff%22%20stroke-width%3D%220.5%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E%3C%21--rotationCenter%3A6.1875%3A6.1875--%3E';

    // https://github.com/Xeltalliv/extensions/blob/examples/examples/custom-field-types.js
    const vm = Scratch.vm;
    const runtime = vm.runtime;
    const hasOwn = (object, property) => Object.prototype.hasOwnProperty.call(object, property);

    Scratch.ArgumentType.TOTNUMBER = 'FieldThirdOptionTheory';

    // Scratch devs forgot to add functionality to change color1, color2, color3
    // for custom fields separately from the category colors, even though
    // it is important feature used by almost all default inputs. Example:
    // https://github.com/LLK/scratch-blocks/blob/bdfeaef0f2021997b85385253604690aa24f299a/blocks_common/math.js#L52-L54
    // the "output" variable may be passed but it does not actually apply in practice so we have to add "fi.output"
    const bcfi = runtime._buildCustomFieldInfo.bind(runtime);
    const bcftfsb = runtime._buildCustomFieldTypeForScratchBlocks.bind(runtime);
    let fi = null;
    runtime._buildCustomFieldInfo = function (fieldName, fieldInfo, extensionId, categoryInfo) {
        fi = fieldInfo;
        return bcfi(fieldName, fieldInfo, extensionId, categoryInfo);
    };
    runtime._buildCustomFieldTypeForScratchBlocks = function (fieldName, output, outputShape, categoryInfo) {
        let res = bcftfsb(fieldName, output, outputShape, categoryInfo);
        if (fi) {
            if (fi.color1) res.json.colour = fi.color1;
            if (fi.color2) res.json.colourSecondary = fi.color2;
            if (fi.color3) res.json.colourTertiary = fi.color3;
            if (hasOwn(fi, 'output')) res.json.output = fi.output;
            fi = null;
        }
        return res;
    };

    // Fields are added later
    const customFieldTypes = {},
    toRegisterOnBlocklyGot = [];
    let implementations = {}, Blockly = null;

    // Implement the field types setup
    implementations[Scratch.ArgumentType.TOTNUMBER] = null;
    customFieldTypes[Scratch.ArgumentType.TOTNUMBER] = {
        output: Scratch.ArgumentType.STRING,
        outputShape: 2,
        color1: '#FFFFFF',
        color2: '#FFFFFF',
        color3: '#FFFFFF',
        implementation: {
            // args is seemingly useless
            // and we use new implementations[...] instead of the class itself
            fromJson: (args) => new implementations[Scratch.ArgumentType.TOTNUMBER](args['NUM']),
        },
    };

    // Some patching based on https://github.com/AshimeeAlt/survs-gallery/blob/main/extensions/0znzw/MoreFields.js
    function onBlockly(_Blockly) {
        Blockly = _Blockly;
        // This fixes a bug where modifying size_.height in updateWidth causes weird issues when dragged,
        // See MoreFields.js at FieldInlineTextarea for reference of usage.
        // https://github.com/FurryR/ Made this patch.
        const _endBlockDrag = Blockly.BlockDragger.prototype.endBlockDrag;
        Blockly.BlockDragger.prototype.endBlockDrag = function (...a) {
            _endBlockDrag.call(this, ...a);
            for (const childBlock of this.draggingBlock_.childBlocks_) {
                const inputList = childBlock.inputList;
                if (inputList.length === 1 && inputList[0].fieldRow.length === 1 && !!inputList[0].fieldRow[0]?.inlineDblRender) childBlock.render();
            }
        };

        // Create the classes and update the implementations to be the classes
        implementations[Scratch.ArgumentType.TOTNUMBER] = class FieldTotNumber extends Blockly.FieldTextInput {
            // For future reference on field functions please refer to:
            // https://developers.google.com/blockly/reference/js/blockly.field_class
            // field based on https://github.com/TurboWarp/scratch-blocks/blob/develop/core/field_number.js
    
            static DROPDOWN_WIDTH = 168
            static NUMPAD_BUTTONS = ['8', '9', 'ϛ', '5', '6', '7', '2', '3', '4', '.', '0', '1', '+', '-', '|', ' ']

            static NUMPAD_DELETE_ICON =
                'data:image/svg+xml;utf8,' +
                '<svg ' +
                'xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">' +
                '<path d="M28.89,11.45H16.79a2.86,2.86,0,0,0-2,.84L9.09,1' +
                '8a2.85,2.85,0,0,0,0,4l5.69,5.69a2.86,2.86,0,0,0,2,.84h12' +
                '.1a2.86,2.86,0,0,0,2.86-2.86V14.31A2.86,2.86,0,0,0,28.89' +
                ',11.45ZM27.15,22.73a1,1,0,0,1,0,1.41,1,1,0,0,1-.71.3,1,1' +
                ',0,0,1-.71-0.3L23,21.41l-2.73,2.73a1,1,0,0,1-1.41,0,1,1,' +
                '0,0,1,0-1.41L21.59,20l-2.73-2.73a1,1,0,0,1,0-1.41,1,1,0,' +
                '0,1,1.41,0L23,18.59l2.73-2.73a1,1,0,1,1,1.42,1.41L24.42,20Z" fill="white"/></svg>'
            /**
             * Return an appropriate restrictor, depending on whether this FieldTotNumber
             * allows decimal or negative numbers.
             * @returns Regular expression for this FieldTotNumber's restrictor.
             */
            constructor(opt_value, opt_validator) {
                opt_value = opt_value && !isNaN(opt_value) ? String(opt_value) : '';
                super(opt_value, opt_validator);
                this.setRestrictor(new RegExp('[\\d]|[\\.]|[-]|[\|]|[+]|[ϛ]'));
                this.addArgType('NUM'); // Not sure what this it, whether I'm using it correctly or even if it is needed
            }

            showEditor_() {
                /*let twAddonsStorage = localStorage ? localStorage.getItem('tw:addons') : null;
                let addons = JSON.parse(twAddonsStorage || {});
                let numberPad = 'number-pad' in addons ? addons['number-pad'] : null;
                const result = (numberPad && 'enabled' in numberPad) ? numberPad['enabled'] : false;
                const showNumPad = result || e?.pointerType === 'touch' || this.useTouchInteraction_;*/
                const showNumPad = true;

                Blockly.FieldTextInput.activeField_ = this;
                // Do not focus on mobile devices so we can show the num-pad
                Blockly.FieldTextInput.prototype.showEditor_.call(this, false, showNumPad);

                // Show a numeric keypad in the drop-down on touch
                if (showNumPad) {
                    this.showNumPad_();
                }
            }

            showNumPad_() {
                // If there is an existing drop-down someone else owns, hide it immediately
                // and clear it.
                Blockly.DropDownDiv.hideWithoutAnimation();
                Blockly.DropDownDiv.clearContent();

                var contentDiv = Blockly.DropDownDiv.getContentDiv();

                // Accessibility properties
                contentDiv.setAttribute('role', 'menu');
                contentDiv.setAttribute('aria-haspopup', 'true');
                contentDiv.style.maxHeight = "600px";

                this.addButtons_(contentDiv);

                // Set colour and size of drop-down
                Blockly.DropDownDiv.setColour(this.sourceBlock_.parentBlock_.getColour(),
                    this.sourceBlock_.getColourTertiary());
                contentDiv.style.width = FieldTotNumber.DROPDOWN_WIDTH + 'px';

                this.position_();
            }

            position_() {
                // Calculate positioning for the drop-down
                // sourceBlock_ is the rendered shadow field input box
                var scale = this.sourceBlock_.workspace.scale;
                var bBox = this.sourceBlock_.getHeightWidth();
                bBox.width *= scale;
                bBox.height *= scale;
                var position = this.getAbsoluteXY_();
                // If we can fit it, render below the shadow block
                var primaryX = position.x + bBox.width / 2;
                var primaryY = position.y + bBox.height;
                // If we can't fit it, render above the entire parent block
                var secondaryX = primaryX;
                var secondaryY = position.y;

                Blockly.DropDownDiv.setBoundsElement(
                    this.sourceBlock_.workspace.getParentSvg().parentNode);
                Blockly.DropDownDiv.show(this, primaryX, primaryY, secondaryX, secondaryY,
                    this.onHide_.bind(this));
            }

            /**
             * Add number, punctuation, and erase buttons to the numeric keypad's content
             * div.
             * @param contentDiv The div for the numeric keypad.
             */
            addButtons_(contentDiv) {
                var buttonColour = this.sourceBlock_.parentBlock_.getColour();
                var buttonBorderColour = this.sourceBlock_.parentBlock_.getColourTertiary();

                // Add numeric keypad buttons
                var buttons = FieldTotNumber.NUMPAD_BUTTONS;
                for (var i = 0, buttonText; buttonText = buttons[i]; i++) {
                    var button = document.createElement('button');
                    button.setAttribute('role', 'menuitem');
                    button.setAttribute('class', 'blocklyNumPadButton');
                    button.setAttribute('style',
                        'background:' + buttonColour + ';' +
                        'border: 1px solid ' + buttonBorderColour + ';');
                    button.title = buttonText;
                    button.textContent = buttonText;
                    Blockly.bindEvent_(button, 'mousedown', button,
                        this.numPadButtonTouch);
                    if (buttonText == ' ') {
                    button.setAttribute('style', 'visibility: hidden');
                    }
                    contentDiv.appendChild(button);
                }
                // Add erase button to the end
                var eraseButton = document.createElement('button');
                eraseButton.setAttribute('role', 'menuitem');
                eraseButton.setAttribute('class', 'blocklyNumPadButton');
                eraseButton.setAttribute('style',
                    'background:' + buttonColour + ';' +
                    'border: 1px solid ' + buttonBorderColour + ';');
                eraseButton.title = 'Delete';

                var eraseImage = document.createElement('img');
                eraseImage.src = FieldTotNumber.NUMPAD_DELETE_ICON;
                eraseButton.appendChild(eraseImage);

                Blockly.bindEvent_(eraseButton, 'mousedown', null,
                    this.numPadEraseButtonTouch);
                contentDiv.appendChild(eraseButton);
            }

            /**
             * Call for when a num-pad number or punctuation button is touched.
             * Determine what the user is inputting and update the text field appropriately.
             * @param e DOM event triggering the touch.
             */
            numPadButtonTouch(e) {
                // String of the button (e.g., '7')
                var spliceValue = this.innerHTML;
                // Old value of the text field
                var oldValue = Blockly.FieldTextInput.htmlInput_.value;
                // Determine the selected portion of the text field
                var selectionStart = Blockly.FieldTextInput.htmlInput_.selectionStart;
                var selectionEnd = Blockly.FieldTextInput.htmlInput_.selectionEnd;

                // Splice in the new value
                var newValue = oldValue.slice(0, selectionStart) + spliceValue +
                    oldValue.slice(selectionEnd);

                // Set new value and advance the cursor
                Blockly.FieldTextInput.activeField_.updateDisplay_.call(this, newValue, selectionStart + spliceValue.length);

                // This is just a click.
                Blockly.Touch.clearTouchIdentifier();

                // Prevent default to not lose input focus
                e.preventDefault();
            }

            /**
             * Call for when the num-pad erase button is touched.
             * Determine what the user is asking to erase, and erase it.
             * @param e DOM event triggering the touch.
             */
            numPadEraseButtonTouch(e) {
                // Old value of the text field
                var oldValue = Blockly.FieldTextInput.htmlInput_.value;
                // Determine what is selected to erase (if anything)
                var selectionStart = Blockly.FieldTextInput.htmlInput_.selectionStart;
                var selectionEnd = Blockly.FieldTextInput.htmlInput_.selectionEnd;

                // If selection is zero-length, shift start to the left 1 character
                if (selectionStart == selectionEnd) {
                    selectionStart = Math.max(0, selectionStart - 1);
                }

                // Cut out selected range
                var newValue = oldValue.slice(0, selectionStart) +
                    oldValue.slice(selectionEnd);

                Blockly.FieldTextInput.activeField_.updateDisplay_.call(this, newValue, selectionStart);

                // This is just a click.
                Blockly.Touch.clearTouchIdentifier();

                // Prevent default to not lose input focus which resets cursors in Chrome
                e.preventDefault();
            }

            /**
             * Update the displayed value and resize/scroll the text field as needed.
             * @param newValue The new text to display.
             * @param newSelection The new index to put the cursor
             */
            updateDisplay_(newValue, newSelection) {
                var htmlInput = Blockly.FieldTextInput.htmlInput_;
                // Updates the display. The actual setValue occurs when editing ends.
                htmlInput.value = newValue;
                // Resize and scroll the text field appropriately
                Blockly.FieldTextInput.prototype.resizeEditor_.call(
                    Blockly.FieldTextInput.activeField_);
                htmlInput.setSelectionRange(newSelection, newSelection);
                htmlInput.scrollLeft = htmlInput.scrollWidth;
                Blockly.FieldTextInput.activeField_.validate_();
            }

            /**
             * Callback for when the drop-down is hidden.
             */
            onHide_() {
                // Clear accessibility properties
                Blockly.DropDownDiv.content_.removeAttribute('role');
                Blockly.DropDownDiv.content_.removeAttribute('aria-haspopup');
            }
        };

        // Registering anything we might have missed
        while (toRegisterOnBlocklyGot.length > 0) {
            const [name, impl] = toRegisterOnBlocklyGot.shift();
            Blockly.Field.register(name, impl);
        }

        // Forcefully refreshing stuff
        // https://github.com/TurboWarp/addons/blob/tw/addons/custom-block-shape/update-all-blocks.js
        const eventsOriginallyEnabled = Blockly.Events.isEnabled(),
        workspace = Blockly.getMainWorkspace();
        Blockly.Events.disable();
        if (workspace) {
            if (vm.editingTarget) {
                vm.emitWorkspaceUpdate();
            }
            const flyout = workspace.getFlyout();
            if (flyout) {
                const flyoutWorkspace = flyout.getWorkspace();
                Blockly.Xml.clearWorkspaceAndLoadFromXml(Blockly.Xml.workspaceToDom(flyoutWorkspace), flyoutWorkspace);
                workspace.getToolbox().refreshSelection();
                workspace.toolboxRefreshEnabled_ = true;
            }
        }
        if (eventsOriginallyEnabled) Blockly.Events.enable();

        // Exposing the field if you want
        Blockly[Scratch.ArgumentType.TOTNUMBER] = implementations[Scratch.ArgumentType.TOTNUMBER];
    }

    // https://github.com/LLK/scratch-vm/blob/f405e59d01a8f9c0e3e986fb5276667a8a3c7d40/test/unit/extension_conversion.js#L85-L124
    // https://github.com/LLK/scratch-vm/commit/ceaa3c7857b79459ccd1b14d548528e4511209e7
    vm.addListener('EXTENSION_FIELD_ADDED', (fieldInfo) => {
        if (Blockly) Blockly.Field.register(fieldInfo.name, fieldInfo.implementation);
        else toRegisterOnBlocklyGot.push([fieldInfo.name, fieldInfo.implementation]);
    });

    // Passes "Blockly" to onBlockly if Scratch.gui is avalible as it does not exist when packaged.
    if (typeof Scratch?.gui === 'object') Scratch.gui.getBlockly().then((Blockly) => onBlockly(Blockly));

    class TotNumbers {
        constructor() {
            this.positiveSymbol = "+";
            this.negativeSymbol = "-";
            this.pleccativeSymbol = "|";
            this.zeroSymbol = "";
            this.validTypes = ["positive", "negative", "pleccative", "zero"];
        }
        _getRandomArbitrary(min, max) {
            return Math.random() * (max - min) + min;
        }
        detectLargeNumber(Num) {
            return typeof Num == 'number' && Num >= Number.MAX_SAFE_INTEGER || typeof Num == 'string' && (Num.includes('e+') || Num.includes('e-') || Num.includes('e|'));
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
            if (this.detectLargeNumber(newNum)) {
                throw new Error('e- numbers are not supported.');
                let E = newNum.indexOf('e');
                let Type = newNum.substring(E + 1, E + 2);
                if (Type == this.positiveSymbol) {
                    return this.validTypes[0];
                } else if (Type == this.negativeSymbol) {
                    return this.validTypes[1];
                } else if (Type == this.pleccativeSymbol) {
                    return this.validTypes[2];
                }
            } else {
                if (newNum.startsWith(this.positiveSymbol)) {
                    return this.validTypes[0];
                } else if (newNum.startsWith(this.negativeSymbol)) {
                    return this.validTypes[1];
                } else if (newNum.startsWith(this.pleccativeSymbol)) {
                    return this.validTypes[2];
                } else if (newNum === "0") {
                    return this.validTypes[3];
                }
            }
            return this.validTypes[0];
        }
        enforceBaseEleven(Num, overrideSymbol = null) {
            if (typeof Num == 'number') {
                let converted = Num.toString(11); // convert to base-11
                let result = converted.replaceAll('a', 'ϛ');
                return (overrideSymbol !== null ? overrideSymbol : (Num > 0 ? this.positiveSymbol : "")) + result;
            } else if (typeof Num == 'string') {
                let symbol = overrideSymbol !== null ? overrideSymbol : this.assignSymbolToType(this.detectType(Num));
                let newNum = this.convertTotIntoNumber(Num, true);
                let converted = newNum.toString(11); // convert to base-11
                let result = converted.replaceAll('a', 'ϛ');
                return symbol + result;
            } else {
                throw new Error("invalid type (for Num): " + Num);
            };
        }
        convertIntoTot(Num) {
            let newNum;
            if (typeof Num == 'number') {
                newNum = this.enforceBaseEleven(Num, (Num > 0 ? this.positiveSymbol : ""));
            } else if (typeof Num == 'string') {
                if (Num === "0" ||
                    Num.startsWith(this.positiveSymbol) || 
                    Num.startsWith(this.negativeSymbol) || 
                    Num.startsWith(this.pleccativeSymbol) ||
                    this.detectLargeNumber(Num)
                ) {
                    newNum = Num;
                    if (newNum.slice(1) === '0') {
                        newNum = '0';
                    }
                } else {
                    newNum = this.positiveSymbol + Num;
                    if ((this.positiveSymbol + Num).slice(1) === '0') {
                        newNum = '0';
                    }
                };
            } else if (typeof Num == 'boolean') {
                if (!!Num) {
                    newNum = this.positiveSymbol + '1';
                } else {
                    newNum = '0';
                }
            } else {
                throw new Error("invalid type (for Num): " + Num);
                // console.error("invalid type for Num: ", Num)
            }
            let check1 = newNum.includes(this.positiveSymbol);
            let check2 = newNum.includes(this.negativeSymbol);
            let check3 = newNum.includes(this.pleccativeSymbol);
            if (
                check1 && check2 || 
                check2 && check3 || 
                check1 && check3 || 
                check1 && check2 && check3
            ) throw new Error("invalid symbol (for Num): " + newNum);
            return newNum;
        }
        _convertNumToBase10(num, base) {
            if (typeof num === 'number') return num; // assume num is already base 10 since numbers only support base 10
            if (typeof num !== 'string') throw new Error("invalid type (for Num): " + Num);
            if (num.includes('.')) {
                let [newNum, decimals = ''] = num.split('.');
                let arrayDecimals = decimals.split('');
                let integer = parseInt(num, base);
                integer = Number(integer);
                for (let i = 0; i < arrayDecimals.length; i++) {
                    let deci = parseInt(arrayDecimals[i], base);
                    integer += Number(deci) / Math.pow(base, i + 1);
                }
                return integer;
            } else {
                let integer = parseInt(num, base);
                return integer;
            }
        }
        convertTotIntoNumber(Tot, forcePositive = false) {
            let newTot = this.convertIntoTot(Tot);
            // pleccative doesn't actually exist in normal numbers so turn it into positive
            if (newTot !== "0" || newTot.startsWith(this.positiveSymbol) || newTot.startsWith(this.pleccativeSymbol) || forcePositive && newTot.startsWith(this.negativeSymbol)) {
                let noSymbol = newTot.slice(1);
                let validBase = noSymbol.replaceAll('ϛ', 'a');
                let stringNumber = this._convertNumToBase10(validBase, 11);
                return Number(stringNumber);
            } else {
                let validBase = newTot.replaceAll('ϛ', 'a');
                let stringNumber = this._convertNumToBase10(validBase, 11);
                return Number(stringNumber);// * newTot.startsWith(this.negativeSymbol) ? -1 : 1;
            }
        }
        correctLargeNumber(Tot) {
            let newTot = Tot;
            let symbol = this.assignSymbolToType(this.detectType(newTot));
            if (newTot.includes('e+')) {
                newTot = newTot.slice(1);
                newTot.replace('e+', 'e' + symbol);
            } else if (newTot.includes('e-')) {
                newTot = newTot.slice(1);
                newTot.replace('e-', 'e' + symbol);
            }
            return newTot;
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
                let xNumber = this.convertTotIntoNumber(newX, true);
                let yNumber = this.convertTotIntoNumber(newY, true);
                let xType = this.detectType(newX);
                let yType = this.detectType(newY);

                if (xType === yType) {
                    symbol = this.assignSymbolToType(xType)
                    chosenNumber = this._getRandomArbitrary(xNumber, yNumber);
                } else if (xType === this.validTypes[3] || yType === this.validTypes[3]) {
                    let notNull = xType !== this.validTypes[3] ?
                        newX : yType !== this.validTypes[3] ?
                            newY : null;
                    chosenNumber = this._getRandomArbitrary(0, this.convertTotIntoNumber(notNull, true));
                    symbol = notNull !== null ? (chosenNumber !== 0 ? this.assignSymbolToType(chosenNumber) : this.zeroSymbol) : this.zeroSymbol;
                } else {
                    chosenNumber = this._getRandomArbitrary(xNumber * -1, yNumber);
                    if (chosenNumber < 0) {
                        symbol = this.assignSymbolToType(xType);
                        chosenNumber *= -1;
                    } else if (chosenNumber == 0) {
                        symbol = this.zeroSymbol;
                    } else {
                        symbol = this.assignSymbolToType(yType);
                    }
                }
                const result = (typeof symbol !== 'string' ? String(symbol) : symbol) + (typeof chosenNumber !== 'string' ? String(chosenNumber) : chosenNumber);
                if (result.slice(1) === '0') return '0';
                return this.enforceBaseEleven(chosenNumber, (typeof symbol !== 'string' ? String(symbol) : symbol));
            }
        }
        round(Num) {
            let newNum = this.convertIntoTot(Num);
            let symbol = this.assignSymbolToType(this.detectType(newNum));
            let rounded = Math.round(this.convertTotIntoNumber(newNum, true));
            const result = this.enforceBaseEleven(rounded, symbol);
            if (result.slice(1) === '0') return '0';
            return this.correctLargeNumber(result);
        }
        add(x, y) {
            let newX = this.convertIntoTot(x);
            let newY = this.convertIntoTot(y);
            let symbolX = this.assignSymbolToType(this.detectType(newX));
            let symbolY = this.assignSymbolToType(this.detectType(newY));
            let calculatableX = this.convertTotIntoNumber(newX, true) || 0;
            let calculatableY = this.convertTotIntoNumber(newY, true) || 0;
            if (symbolX === symbolY) {
                const result = this.enforceBaseEleven(calculatableX + calculatableY, symbolX);
                return this.convertIntoTot(result);
            } else {
                if (calculatableX > calculatableY) {
                    const result = this.enforceBaseEleven(calculatableX - calculatableY, symbolX);
                    return this.convertIntoTot(result);
                } else if (calculatableX == calculatableY) {
                    return this.convertIntoTot('0');
                } else if (calculatableX < calculatableY) {
                    const result = this.enforceBaseEleven(calculatableY - calculatableX, symbolY);
                    return this.convertIntoTot(result);
                }
            }
        }
        subtract(x, y) {
            let newX = this.convertIntoTot(x);
            let newY = this.convertIntoTot(y);
            let symbolX = this.assignSymbolToType(this.detectType(newX));
            let symbolY = this.assignSymbolToType(this.detectType(newY));
            let calculatableX = this.convertTotIntoNumber(newX, true) || 0;
            let calculatableY = this.convertTotIntoNumber(newY, true) || 0;
            if (symbolX === symbolY) {
                if (calculatableX > calculatableY) {
                    const result = this.enforceBaseEleven(calculatableX - calculatableY, symbolX);
                    return this.convertIntoTot(result);
                } else if (calculatableX == calculatableY) {
                    return this.convertIntoTot('0');
                } else if (calculatableX < calculatableY) {
                    return NaN; // Since pleccative numbers exist here, negative numbers are no longer truly the opposite, so just do a 0/0 thing
                }
            } else if (symbolX == this.zeroSymbol) {
                if (calculatableX < calculatableY) {
                    return NaN; // Since pleccative numbers exist here, negative numbers are no longer truly the opposite, so just do a 0/0 thing
                } else {
                    return this.convertIntoTot('0');
                }
            } else {
                const result = this.enforceBaseEleven(calculatableX + calculatableY, symbolX);
                return this.convertIntoTot(result);
            }
        }
        multiply(x, y) {
            let newX = this.convertIntoTot(x);
            let newY = this.convertIntoTot(y);
            let symbolX = this.assignSymbolToType(this.detectType(newX));
            let symbolY = this.assignSymbolToType(this.detectType(newY));
            let calculatableX = this.convertTotIntoNumber(newX, true) || 0;
            let calculatableY = this.convertTotIntoNumber(newY, true) || 0;
            if (symbolX === symbolY) {
                const result = this.enforceBaseEleven(calculatableX * calculatableY, symbolX);
                return this.convertIntoTot(result);
            } else {
                if (
                    (symbolX == this.positiveSymbol && symbolY == this.negativeSymbol) || 
                    (symbolX == this.negativeSymbol && symbolY == this.positiveSymbol)
                ) {
                    const result = this.enforceBaseEleven(calculatableX * calculatableY, this.pleccativeSymbol);
                    return this.convertIntoTot(result);
                } else if (
                    (symbolX == this.pleccativeSymbol && symbolY == this.positiveSymbol) || 
                    (symbolX == this.positiveSymbol && symbolY == this.pleccativeSymbol)
                ) {
                    const result = this.enforceBaseEleven(calculatableX * calculatableY, this.negativeSymbol);
                    return this.convertIntoTot(result);
                } else if (
                    (symbolX == this.pleccativeSymbol && symbolY == this.negativeSymbol) || 
                    (symbolX == this.negativeSymbol && symbolY == this.pleccativeSymbol)
                ) {
                    const result = this.enforceBaseEleven(calculatableX * calculatableY, this.positiveSymbol);
                    return this.convertIntoTot(result);
                } else if (
                    symbolX == this.zeroSymbol || symbolY == this.zeroSymbol
                ) {
                    return this.convertIntoTot('0');
                }
            }
        }
        divide(x, y) {
            let newX = this.convertIntoTot(x);
            let newY = this.convertIntoTot(y);
            let symbolX = this.assignSymbolToType(this.detectType(newX));
            let symbolY = this.assignSymbolToType(this.detectType(newY));
            let calculatableX = this.convertTotIntoNumber(newX, true) || 0;
            let calculatableY = this.convertTotIntoNumber(newY, true) || 0;
            if (symbolX === symbolY) {
                const result = this.enforceBaseEleven(calculatableX / calculatableY, symbolX);
                return this.convertIntoTot(result);
            } else {
                if (
                    (symbolX == this.positiveSymbol && symbolY == this.negativeSymbol) || 
                    (symbolX == this.negativeSymbol && symbolY == this.positiveSymbol)
                ) {
                    const result = this.enforceBaseEleven(calculatableX / calculatableY, this.pleccativeSymbol);
                    return this.convertIntoTot(result);
                } else if (
                    (symbolX == this.pleccativeSymbol && symbolY == this.positiveSymbol) || 
                    (symbolX == this.positiveSymbol && symbolY == this.pleccativeSymbol)
                ) {
                    const result = this.enforceBaseEleven(calculatableX / calculatableY, this.negativeSymbol);
                    return this.convertIntoTot(result);
                } else if (
                    (symbolX == this.pleccativeSymbol && symbolY == this.negativeSymbol) || 
                    (symbolX == this.negativeSymbol && symbolY == this.pleccativeSymbol)
                ) {
                    const result = this.enforceBaseEleven(calculatableX / calculatableY, this.positiveSymbol);
                    return this.convertIntoTot(result);
                } else if (
                    symbolX == this.zeroSymbol
                ) {
                    return this.convertIntoTot('0');
                } else if (
                    symbolY == this.zeroSymbol
                ) {
                    return Infinity;
                }
            }
        }
        // W.I.P
        remainder(x, y) {
            let newX = this.convertIntoTot(x);
            let newY = this.convertIntoTot(y);
            let symbolX = this.assignSymbolToType(this.detectType(newX));
            let symbolY = this.assignSymbolToType(this.detectType(newY));
            let calculatableX = this.convertTotIntoNumber(newX, true) || 0;
            let calculatableY = this.convertTotIntoNumber(newY, true) || 0;
            if (symbolX === symbolY) {
                const result = this.enforceBaseEleven(calculatableX % calculatableY, symbolX);
                return this.convertIntoTot(result);
            } else {
                if (
                    symbolY == this.zeroSymbol
                ) {
                    return NaN;
                } else {
                    const result = this.enforceBaseEleven(calculatableX % calculatableY, symbolX);
                    return this.convertIntoTot(result);
                }
            }
        }
        lesserThan(x, y) {
            let newX = this.convertIntoTot(x);
            let newY = this.convertIntoTot(y);
            let symbolX = this.assignSymbolToType(this.detectType(newX));
            let symbolY = this.assignSymbolToType(this.detectType(newY));
            let calculatableX = this.convertTotIntoNumber(newX, true) || 0;
            let calculatableY = this.convertTotIntoNumber(newY, true) || 0;
            return calculatableX < calculatableY;
        }
        equalsTo(x, y) {
            let newX = this.convertIntoTot(x);
            let newY = this.convertIntoTot(y);
            let symbolX = this.assignSymbolToType(this.detectType(newX));
            let symbolY = this.assignSymbolToType(this.detectType(newY));
            let calculatableX = this.convertTotIntoNumber(newX, true) || 0;
            let calculatableY = this.convertTotIntoNumber(newY, true) || 0;
            return calculatableX == calculatableY;
        }
        greaterThan(x, y) {
            let newX = this.convertIntoTot(x);
            let newY = this.convertIntoTot(y);
            let symbolX = this.assignSymbolToType(this.detectType(newX));
            let symbolY = this.assignSymbolToType(this.detectType(newY));
            let calculatableX = this.convertTotIntoNumber(newX, true) || 0;
            let calculatableY = this.convertTotIntoNumber(newY, true) || 0;
            return calculatableX == calculatableY;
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
                    /*
                    {
                        blockType: "label",
                        text: "Flansh",
                    },
                    {
                        opcode: 'flanshOld',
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
                        text: "Velorix",
                    },
                    {
                        opcode: 'velorixOld',
                        blockType: Scratch.BlockType.REPORTER,
                        text: '[VELORIX] x: [X] y: [Y] n: [N]',
                        extensions: ['colours_operators'],
                        arguments: {
                            VELORIX: {
                                type: Scratch.ArgumentType.IMAGE,
                                dataURI: velorix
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
                        opcode: 'vodeeOld',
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
                    },*/
                    {
                        blockType: "label",
                        text: "Operators",
                    },
                    {
                        opcode: 'detectTypeNumber',
                        blockType: Scratch.BlockType.REPORTER,
                        text: 'type of number: [X]',
                        extensions: ['colours_operators'],
                        arguments: {
                            X: {
                                type: Scratch.ArgumentType.TOTNUMBER,
                                defaultValue: "|1",
                            }
                        }
                    },
                    {
                        opcode: 'convertNumber',
                        blockType: Scratch.BlockType.REPORTER,
                        text: 'convert [X] to t.o.t.',
                        extensions: ['colours_operators'],
                        arguments: {
                            X: {
                                type: Scratch.ArgumentType.NUMBER,
                                defaultValue: "1",
                            }
                        }
                    },
                    {
                        opcode: 'convertTotNumber',
                        blockType: Scratch.BlockType.REPORTER,
                        text: 'convert t.o.t. [X] to regular number',
                        extensions: ['colours_operators'],
                        arguments: {
                            X: {
                                type: Scratch.ArgumentType.TOTNUMBER,
                                defaultValue: "1",
                            }
                        }
                    },
                    "---",
                    {
                        opcode: 'add',
                        blockType: Scratch.BlockType.REPORTER,
                        text: '[X] + [Y]',
                        extensions: ['colours_operators'],
                        arguments: {
                            X: {
                                type: Scratch.ArgumentType.TOTNUMBER,
                                defaultValue: "",
                            },
                            Y: {
                                type: Scratch.ArgumentType.TOTNUMBER,
                                defaultValue: "",
                            }
                        }
                    },
                    {
                        opcode: 'subtract',
                        blockType: Scratch.BlockType.REPORTER,
                        text: '[X] - [Y]',
                        extensions: ['colours_operators'],
                        arguments: {
                            X: {
                                type: Scratch.ArgumentType.TOTNUMBER,
                                defaultValue: "",
                            },
                            Y: {
                                type: Scratch.ArgumentType.TOTNUMBER,
                                defaultValue: "",
                            }
                        }
                    },
                    {
                        opcode: 'multiply',
                        blockType: Scratch.BlockType.REPORTER,
                        text: '[X] * [Y]',
                        extensions: ['colours_operators'],
                        arguments: {
                            X: {
                                type: Scratch.ArgumentType.TOTNUMBER,
                                defaultValue: "",
                            },
                            Y: {
                                type: Scratch.ArgumentType.TOTNUMBER,
                                defaultValue: "",
                            }
                        }
                    },
                    {
                        opcode: 'divide',
                        blockType: Scratch.BlockType.REPORTER,
                        text: '[X] / [Y]',
                        extensions: ['colours_operators'],
                        arguments: {
                            X: {
                                type: Scratch.ArgumentType.TOTNUMBER,
                                defaultValue: "",
                            },
                            Y: {
                                type: Scratch.ArgumentType.TOTNUMBER,
                                defaultValue: "",
                            }
                        }
                    },
                    {
                        opcode: 'flansh',
                        blockType: Scratch.BlockType.REPORTER,
                        text: '[X] [FLANSH] [Y]',
                        extensions: ['colours_operators'],
                        arguments: {
                            X: {
                                type: Scratch.ArgumentType.TOTNUMBER,
                                defaultValue: "",
                            },
                            FLANSH: {
                                type: Scratch.ArgumentType.IMAGE,
                                dataURI: flansh
                            },
                            Y: {
                                type: Scratch.ArgumentType.TOTNUMBER,
                                defaultValue: "",
                            }
                        }
                    },
                    "---",
                    {
                        opcode: 'randomNumber',
                        blockType: Scratch.BlockType.REPORTER,
                        text: 'pick random [X] to [Y]',
                        extensions: ['colours_operators'],
                        arguments: {
                            X: {
                                type: Scratch.ArgumentType.TOTNUMBER,
                                defaultValue: "1",
                            },
                            Y: {
                                type: Scratch.ArgumentType.TOTNUMBER,
                                defaultValue: "10",
                            }
                        }
                    },
                    "---",
                    {
                        opcode: 'lesserThan',
                        blockType: Scratch.BlockType.BOOLEAN,
                        text: '[X] < [Y]',
                        extensions: ['colours_operators'],
                        arguments: {
                            X: {
                                type: Scratch.ArgumentType.TOTNUMBER,
                                defaultValue: "",
                            },
                            Y: {
                                type: Scratch.ArgumentType.TOTNUMBER,
                                defaultValue: "",
                            }
                        }
                    },
                    {
                        opcode: 'equalsTo',
                        blockType: Scratch.BlockType.BOOLEAN,
                        text: '[X] = [Y]',
                        extensions: ['colours_operators'],
                        arguments: {
                            X: {
                                type: Scratch.ArgumentType.TOTNUMBER,
                                defaultValue: "",
                            },
                            Y: {
                                type: Scratch.ArgumentType.TOTNUMBER,
                                defaultValue: "",
                            }
                        }
                    },
                    {
                        opcode: 'greaterThan',
                        blockType: Scratch.BlockType.BOOLEAN,
                        text: '[X] > [Y]',
                        extensions: ['colours_operators'],
                        arguments: {
                            X: {
                                type: Scratch.ArgumentType.TOTNUMBER,
                                defaultValue: "",
                            },
                            Y: {
                                type: Scratch.ArgumentType.TOTNUMBER,
                                defaultValue: "",
                            }
                        }
                    },
                    {
                        opcode: 'mod',
                        blockType: Scratch.BlockType.REPORTER,
                        text: '[X] mod [Y]',
                        extensions: ['colours_operators'],
                        hideFromPalette: true,
                        arguments: {
                            X: {
                                type: Scratch.ArgumentType.TOTNUMBER,
                                defaultValue: "",
                            },
                            Y: {
                                type: Scratch.ArgumentType.TOTNUMBER,
                                defaultValue: "",
                            }
                        }
                    },
                    "---",
                    {
                        opcode: 'roundNumber',
                        blockType: Scratch.BlockType.REPORTER,
                        text: 'round [X]',
                        extensions: ['colours_operators'],
                        arguments: {
                            X: {
                                type: Scratch.ArgumentType.TOTNUMBER,
                                defaultValue: "",
                            }
                        }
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
                                type: Scratch.ArgumentType.TOTNUMBER,
                                defaultValue: "5",
                            },
                            Y: {
                                type: Scratch.ArgumentType.TOTNUMBER,
                                defaultValue: "3",
                            }
                        }
                    },
                    {
                        opcode: 'velorix',
                        blockType: Scratch.BlockType.REPORTER,
                        text: '[VELORIX] x: [X] y: [Y] n: [N]',
                        extensions: ['colours_operators'],
                        arguments: {
                            VELORIX: {
                                type: Scratch.ArgumentType.IMAGE,
                                dataURI: velorix
                            },
                            X: {
                                type: Scratch.ArgumentType.TOTNUMBER,
                                defaultValue: "3",
                            },
                            Y: {
                                type: Scratch.ArgumentType.TOTNUMBER,
                                defaultValue: "4",
                            },
                            N: {
                                type: Scratch.ArgumentType.TOTNUMBER,
                                defaultValue: "2",
                            }
                        }
                    },
                ],
                customFieldTypes
            }
        }
        flanshOld(args) {
            let X = args.X;
            let Y = args.Y;
            return X / Y + Y
        }
        velorixOld(args) {
            let X = args.X;
            let Y = args.Y;
            let N = args.N;

            let velorix1 = X / Y;
            for (let i = 1; i < N; i++) {
                velorix1 = X / velorix1
            };
            return velorix1;
        }
        vodeeOld(args) {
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
            let X = Scratch.Cast.toString(args.X);
            let Y = Scratch.Cast.toString(args.Y);
            const result = this.NumberSystem.randomNumber(X, Y);
            if (X.includes('.') || Y.includes('.')) {
                return result;
            } else {
                return this.NumberSystem.round(result);
            }
        }
        convertNumber(args) {
            let X = Scratch.Cast.toNumber(args.X);
            let result = this.NumberSystem.enforceBaseEleven(X);
            return this.NumberSystem.convertIntoTot(result);
        }
        convertTotNumber(args) {
            let X = Scratch.Cast.toString(args.X);
            return this.NumberSystem.convertTotIntoNumber(X);
        }
        roundNumber(args) {
            let X = Scratch.Cast.toString(args.X);
            return this.NumberSystem.round(X);
        }
        detectTypeNumber(args) {
            let X = Scratch.Cast.toString(args.X);
            return this.NumberSystem.detectType(X);
        }
        add(args) {
            let X = Scratch.Cast.toString(args.X);
            let Y = Scratch.Cast.toString(args.Y);
            return this.NumberSystem.add(X, Y);
        }
        subtract(args) {
            let X = Scratch.Cast.toString(args.X);
            let Y = Scratch.Cast.toString(args.Y);
            return this.NumberSystem.subtract(X, Y);
        }
        multiply(args) {
            let X = Scratch.Cast.toString(args.X);
            let Y = Scratch.Cast.toString(args.Y);
            return this.NumberSystem.multiply(X, Y);
        }
        divide(args) {
            let X = Scratch.Cast.toString(args.X);
            let Y = Scratch.Cast.toString(args.Y);
            return this.NumberSystem.divide(X, Y);
        }
        flansh(args) {
            let X = Scratch.Cast.toString(args.X);
            let Y = Scratch.Cast.toString(args.Y);
            let divided = this.divide(args);
            return this.add({
                X: this.divide(args),
                Y: Y
            });
        }
        lesserThan(args) {
            let X = Scratch.Cast.toString(args.X);
            let Y = Scratch.Cast.toString(args.Y);
            
            return this.NumberSystem.lesserThan(X, Y);
        }
        equalsTo(args) {
            let X = Scratch.Cast.toString(args.X);
            let Y = Scratch.Cast.toString(args.Y);
            
            return this.NumberSystem.equalsTo(X, Y);
        }
        greaterThan(args) {
            let X = Scratch.Cast.toString(args.X);
            let Y = Scratch.Cast.toString(args.Y);
            
            return this.NumberSystem.greaterThan(X, Y);
        }
        mod(args) {
            let X = Scratch.Cast.toString(args.X);
            let Y = Scratch.Cast.toString(args.Y);
            
            let result = this.NumberSystem.remainder(X, Y);
            if (this.lesserThan({
                X: this.divide({
                    X: result,
                    Y: Y
                }),
                Y: 0
            })) result = this.add({
                X: result,
                Y: Y
            });
            return result;
        }
        velorix(args) {
            let X = Scratch.Cast.toString(args.X);
            let Y = Scratch.Cast.toString(args.Y);
            let N = Scratch.Cast.toString(args.N);

            let velorix1 = this.divide({
                X: X,
                Y: Y
            });
            for (let i = 1; i < N; i++) {
                velorix1 = this.divide({
                    X: X,
                    Y: velorix1
                });
            };
            return velorix1;
        }
        vodee(args) {
            let X = Scratch.Cast.toString(args.X);
            let Y = Scratch.Cast.toString(args.Y);

            let vodee1 = X;
            let temp = 0;
            let equation;
            for (let i = 1; i < Y; i++) {
                temp = 0;
                for (let j = 1; j < (i + 2); j++) {
                    equation = this.multiply({
                        X: X,
                        Y: j
                    });
                    temp = this.add({
                        X: temp,
                        Y: equation
                    });
                };
                vodee1 = this.add({
                    X: vodee1,
                    Y: temp
                });
            };
            return vodee1;
        }
    }

    // 'extensions' reimplementation by Xeltalliv:
    // https://github.com/Xeltalliv/extensions/blob/examples/examples/extension-colors.js
    // Adding support for 'extensions' block argument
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