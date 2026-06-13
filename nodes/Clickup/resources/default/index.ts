import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "List All Questions",
					"value": "List All Questions",
					"action": "List All Questions",
					"description": "List All Questions",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/questions"
						}
					}
				},
				{
					"name": "Create A New Question",
					"value": "Create A New Question",
					"action": "Create a New Question",
					"description": "You may create your own question using this action. It takes a JSON\nobject containing a question and a collection of answers in the\nform of choices.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/questions"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /questions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List All Questions"
					]
				}
			}
		},
		{
			"displayName": "POST /questions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create A New Question"
					]
				}
			}
		},
		{
			"displayName": "Choices",
			"name": "choices",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "choices",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create A New Question"
					]
				}
			}
		},
		{
			"displayName": "Question",
			"name": "question",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "question",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create A New Question"
					]
				}
			}
		},
];
