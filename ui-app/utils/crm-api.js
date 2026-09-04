export const submitLeadToCRM = async (leadData, source) => {
    console.log(`[CRM MOCK] Attempting to submit lead from source: ${source}`);

    const payload = {
        firstName: leadData.name ? leadData.name.split(' ')[0] : '',
        lastName: leadData.name ? leadData.name.split(' ').slice(1).join(' ') : '',
        email: leadData.email || '',
        phone: leadData.phone || '',
        source: source,
        tags: [],
        customFields: leadData.customFields || {}
    };

    if (source === 'Website_Home_Valuation') {
        payload.tags.push('Seller_Lead_TopFunnel');
    } else if (source === 'Buyer_Dream_Home_Quiz') {
        payload.tags.push('Buyer_Lead_Organic');
    }

    console.log('[CRM MOCK] Payload Constructed:', JSON.stringify(payload, null, 2));

    return new Promise((resolve) => {
        setTimeout(() => {
            console.log('[CRM MOCK] Lead successfully ingested. Return Status: 200 OK');
            resolve({ success: true, message: 'Lead added to CRM' });
        }, 1000);
    });
};