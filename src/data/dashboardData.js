// Initial dashboard configuration data
export const initialDashboardData = {
    categories: [
        {
            id: 'cspm-dashboard',
            name: 'CSPM Dashboard',
            widgets: [
                {
                    id: 'cloud-accounts',
                    name: 'Cloud Accounts',
                    type: 'donut',
                    data: {
                        total: 2,
                        connected: 2,
                        notConnected: 0
                    }
                },
                {
                    id: 'cloud-account-risk',
                    name: 'Cloud Account Risk Assessment',
                    type: 'donut',
                    data: {
                        total: 9659,
                        failed: 1689,
                        warning: 681,
                        notAvailable: 36,
                        passed: 7253
                    }
                }
            ]
        },
        {
            id: 'cspm-executive',
            name: 'CSPM Executive Dashboard',
            widgets: [
                {
                    id: 'cloud-accounts-exec',
                    name: 'Cloud Accounts',
                    type: 'donut',
                    data: {
                        total: 2,
                        connected: 2,
                        notConnected: 0
                    }
                },
                {
                    id: 'cloud-account-risk-exec',
                    name: 'Cloud Account Risk Assessment',
                    type: 'donut',
                    data: {
                        total: 9659,
                        failed: 1689,
                        warning: 681,
                        notAvailable: 36,
                        passed: 7253
                    }
                }
            ]
        },
        {
            id: 'cwpp-dashboard',
            name: 'CWPP Dashboard',
            widgets: [
                {
                    id: 'namespace-alerts',
                    name: 'Top 5 Namespace Specific Alerts',
                    type: 'empty',
                    data: {
                        message: 'No graph data available!'
                    }
                },
                {
                    id: 'workload-alerts',
                    name: 'Workload Alerts',
                    type: 'empty',
                    data: {
                        message: 'No graph data available!'
                    }
                }
            ]
        },
        {
            id: 'registry-scan',
            name: 'Registry Scan',
            widgets: [
                {
                    id: 'image-risk-assessment',
                    name: 'Image Risk Assessment',
                    type: 'progress',
                    data: {
                        total: 1470,
                        critical: 9,
                        high: 150
                    }
                },
                {
                    id: 'image-security-issues',
                    name: 'Image Security Issues',
                    type: 'progress',
                    data: {
                        total: 2,
                        critical: 2,
                        high: 0
                    }
                }
            ]
        }
    ]
};

// Widget templates for adding new widgets
export const widgetTemplates = [
    {
        id: 'cloud-accounts-template',
        name: 'Cloud Accounts',
        type: 'donut',
        data: {
            total: 0,
            connected: 0,
            notConnected: 0,
            failed: 0,
            warning: 0,
            notAvailable: 0,
            passed: 0
        }
    },
    {
        id: 'cloud-account-risk-template',
        name: 'Cloud Account Risk Assessment',
        type: 'donut',
        data: {
            total: 0,
            connected: 0,
            notConnected: 0,
            failed: 0,
            warning: 0,
            notAvailable: 0,
            passed: 0
        }
    },
    {
        id: 'namespace-alerts-template',
        name: 'Top 5 Namespace Specific Alerts',
        type: 'empty',
        data: {
            message: 'No graph data available!'
        }
    },
    {
        id: 'workload-alerts-template',
        name: 'Workload Alerts',
        type: 'empty',
        data: {
            message: 'No graph data available!'
        }
    },
    {
        id: 'image-risk-assessment-template',
        name: 'Image Risk Assessment',
        type: 'progress',
        data: {
            total: 0,
            critical: 0,
            high: 0
        }
    },
    {
        id: 'image-security-issues-template',
        name: 'Image Security Issues',
        type: 'progress',
        data: {
            total: 0,
            critical: 0,
            high: 0
        }
    }
];