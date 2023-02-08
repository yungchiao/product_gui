import ace from 'ace-builds';
import 'ace-builds/src-noconflict/ext-language_tools';
ace.require("ace/ext/language_tools");

/* theme */
import themeGithubUrl from 'ace-builds/src-noconflict/theme-github?url';
ace.config.setModuleUrl('ace/theme/github', themeGithubUrl);

import themeChromeUrl from 'ace-builds/src-noconflict/theme-chrome?url';
ace.config.setModuleUrl('ace/theme/chrome', themeChromeUrl);

import themeMonokaiUrl from 'ace-builds/src-noconflict/theme-monokai?url';
ace.config.setModuleUrl('ace/theme/monokai', themeMonokaiUrl);

/* mode */
import modeXml from 'ace-builds/src-noconflict/mode-xml?url';
ace.config.setModuleUrl('ace/mode/xml', modeXml)

import modeYamlUrl from 'ace-builds/src-noconflict/mode-yaml?url';
ace.config.setModuleUrl('ace/mode/yaml', modeYamlUrl);

import modeJson from 'ace-builds/src-noconflict/mode-json?url'
ace.config.setModuleUrl('ace/mode/json', modeJson);

import modeProperties from 'ace-builds/src-noconflict/mode-properties?url'
ace.config.setModuleUrl('ace/mode/properties', modeProperties);

/* worker */
import workerBaseUrl from 'ace-builds/src-noconflict/worker-base?url';
ace.config.setModuleUrl('ace/mode/base', workerBaseUrl);

import workerYamlUrl from 'ace-builds/src-noconflict/worker-yaml?url';
ace.config.setModuleUrl('ace/mode/yaml_worker', workerYamlUrl);

import workerXmlUrl from 'ace-builds/src-noconflict/worker-xml?url';
ace.config.setModuleUrl('ace/mode/xml_worker', workerXmlUrl)

import workerJsonUrl from 'ace-builds/src-noconflict/worker-json?url';
ace.config.setModuleUrl('ace/mode/json_worker', workerJsonUrl)

/* snippet */
import snippetsYamlUrl from 'ace-builds/src-noconflict/snippets/yaml?url';
ace.config.setModuleUrl('ace/snippets/yaml', snippetsYamlUrl);

import snippetsXmlUrl from 'ace-builds/src-noconflict/snippets/xml?url';
ace.config.setModuleUrl('ace/snippets/xml', snippetsXmlUrl);

import snippetsJsonUrl from 'ace-builds/src-noconflict/snippets/json?url';
ace.config.setModuleUrl('ace/snippets/json', snippetsJsonUrl);

import snippetsPropertiesUrl from 'ace-builds/src-noconflict/snippets/properties?url';
ace.config.setModuleUrl('ace/snippets/properties', snippetsPropertiesUrl);
