import React from 'react';

import defaultExtensionIcon from './icons/placeholder.png';

import dmPythonIcon from './icons/python.png';
import dmLuaIcon from './icons/lua.png';
import dmKeysPlusIcon from './icons/keysPlus.png';
import alertsIcon from './icons/alerts.png';
import dmThirdOptionTheoryIcon from './icons/thirdOptionTheory.png';

const extensionUrl = "https://raw.githubusercontent.com/Dinosaurmod/extensions/refs/heads/main/src/extensions/";
const jokeUrlThing = "livetests_joke/";
const legacyExtensionUrl = "https://gabsthecuriouskid.github.io/DinosaurModExtensions/";

const menuItems = [
    {
        name: 'Site Runtime',
        extensionId: extensionUrl + 'webextension.js',
        iconURL: legacyExtensionUrl + 'images/site-runtime.png',
        description: 'A Combined version of multiple extensions: Packager Applications & AdaBrowser',
        featured: true,
        extDeveloper: 'MrIncredibleMaker',
        internetConnectionRequired: true,
        disabled: false
    },
    {
        name: 'Keys+',
        extensionId: extensionUrl + 'keys-plus-extension.js',
        iconURL: dmKeysPlusIcon,
        description: 'Detect more keys when they are pressed or hit and make certain keys typable.',
        extDeveloper: 'MrIncredibleMaker',
        inspiredExt: 'Typable Tab Character Extension and More Keys Events (by julmik6478) Extension',
        featured: true
    },
    {
        name: 'GitHub API',
        extensionId: extensionUrl + 'github-api.js',
        iconURL: legacyExtensionUrl + 'images/githubapi.png',
        description: 'Fetch IDs, Description, etc. from Repositories, Users and Organizations.',
        internetConnectionRequired: true,
        extDeveloper: 'MrIncredibleMaker',
        featured: true
    },
    {
        name: 'Python',
        extensionId: extensionUrl + 'python.js',
        iconURL: dmPythonIcon,
        description: 'Run your own custom code written in Python using Pyodide!',
        credits: ['Pyodide'],
        extDeveloper: 'MrIncredibleMaker',
        internetConnectionRequired: true,
        featured: true
    },
    {
        name: 'Lua',
        extensionId: extensionUrl + 'lua.js',
        iconURL: dmLuaIcon,
        description: 'Run your own custom code written in Lua using Fengari!',
        credits: ['Fengari'],
        extDeveloper: 'MrIncredibleMaker',
        internetConnectionRequired: true,
        featured: true
    },
    {
        name: 'Browser Alerts',
        extensionId: extensionUrl + 'alerts.js',
        iconURL: alertsIcon,
        description: 'Adds custom browser alert popups and notifications.',
        extDeveloper: 'panickj',
        featured: true
    },
];

const jokeMenuItems = [
    {
        name: 'Typable Tab Key',
        extensionId: extensionUrl + jokeUrlThing + 'typable-tab-character.js',
        iconURL: defaultExtensionIcon,
        description: 'This Extension was replaced by the Keys+ Extension. Gives the ability of typing the tab character.',
        extDeveloper: 'MrIncredibleMaker',
        featured: true
    },
    {
        name: 'Useless blocks',
        extensionId: extensionUrl + jokeUrlThing + 'Useless_Blocks.js',
        iconURL: legacyExtensionUrl + 'images/Useless_Blocks.png',
        description: '',
        extDevHREF: {
            name: "Jambs / jlgri",
            href: "https://www.youtube.com/channel/UCJzRC3HsauioZoc9vKC6W4g"
        },
        featured: true
    },
    {
        name: 'Dogs',
        extensionId: extensionUrl + jokeUrlThing + 'dogs.js',
        iconURL: defaultExtensionIcon,
        description: 'Blocks related to dogs.',
        featured: true,
        inspiredExt: 'G1nX\'s Cats Extension',
        extDeveloper: 'MrIncredibleMaker'
    },
    {
        name: 'Dinosaurs',
        extensionId: extensionUrl + 'dinosaurs.js',
        iconURL: defaultExtensionIcon,
        description: 'Blocks related to dinosaurs.',
        featured: true,
        inspiredExt: 'G1nX\'s Cats Extension',
        extDeveloper: 'amadoucdiop-sketch'
    },
    {
        name: 'Functions and Tests',
        extensionId: extensionUrl + jokeUrlThing + 'jasmine.js',
        iconURL: defaultExtensionIcon,
        description: '',
        featured: true,
        disabled: true,
        inspiredExt: 'Jasmine (JS Framework)',
        extDeveloper: 'MrIncredibleMaker'
    },
    {
        name: 'Third Options Theory',
        extensionId: extensionUrl + jokeUrlThing + 'third-options-theory.js',
        iconURL: dmThirdOptionTheoryIcon,
        description: '[Beta] Play around with the new Vodee, Velorix and Flansh functions aswell as Pleccative numbers and K e i s!',
        featured: true,
        credits: ['Xeltalliv & AshimeeAlt (for Extension-Colors and Custom-Field-Types Code)'],
        inspiredExt: '@kittenfacerb from X (Twitter)',
        extDeveloper: 'MrIncredibleMaker'
    },
    /*{
        name: 'Dinosaurmod\'s test extension',
        extensionId: extensionUrl + jokeUrlThing + 'test.js',
        iconURL: defaultExtensionIcon,
        description: 'Dinosaurmod\'s own Test Extension to see what\'s possible or not. DON\'T USE THIS IN PRODUCTION as blocks can change and may corrupt your projects.',
        featured: true,
        extDeveloper: 'MrIncredibleMaker'
    },*/
];

export default [menuItems, jokeMenuItems];