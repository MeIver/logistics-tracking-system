export class TrackingEvent {
    trackingNumber: string = '';
    status: string = '';
    location: string = '';
    description: string = '';
    timestamp: Date = new Date();
    operator: string = '';
    notes: string = '';
    
    // 验证方法（与Shipment中类似）
    validate(): string[] {
        const errors: string[] = [];
        
        if (!this.trackingNumber) errors.push('追踪号码不能为空');
        if (!this.status) errors.push('状态不能为空');
        if (!this.location) errors.push('位置不能为空');
        if (!this.description) errors.push('描述不能为空');
        
        return errors;
    }
    
    // 重复的格式化方法
    toJSON(): any {
        return {
            trackingNumber: this.trackingNumber,
            status: this.status,
            location: this.location,
            description: this.description,
            timestamp: this.timestamp.toISOString(),
            operator: this.operator
        };
    }
}