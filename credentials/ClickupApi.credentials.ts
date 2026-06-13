import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ClickupApi implements ICredentialType {
        name = 'N8nDevClickupApi';

        displayName = 'Clickup API';

        icon: Icon = { light: 'file:../nodes/Clickup/clickup.png', dark: 'file:../nodes/Clickup/clickup.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://polls.apiblueprint.org',
                        required: true,
                        placeholder: 'https://polls.apiblueprint.org',
                        description: 'The base URL of your Clickup API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
