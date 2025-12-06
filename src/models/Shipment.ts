// 上帝类 - 承担过多职责
export class Shipment {
    trackingNumber: string = '';
    status: string = 'created';
    origin: string = '';
    destination: string = '';
    weight: number = 0;
    dimensions: { length: number; width: number; height: number } = { length: 0, width: 0, height: 0 };
    carrier: string = '';
    shipper: any = {};
    recipient: any = {};
    insuranceAmount: number = 0;
    customsInfo: any = {};
    specialInstructions: string = '';
    createdAt: Date = new Date();
    lastUpdated: Date = new Date();
    deliveredAt: Date | null = null;
    
    // 业务逻辑方法（应该放在服务层）
    calculateShippingCost(): number {
        let cost = 10; // 基础费用
        
        // 根据重量计算
        if (this.weight > 10) {
            cost += (this.weight - 10) * 2;
        }
        
        // 根据距离计算（简化）
        if (this.origin && this.destination) {
            // 假设距离计算
            cost += 5;
        }
        
        // 保险费用
        if (this.insuranceAmount > 0) {
            cost += this.insuranceAmount * 0.01;
        }
        
        return cost;
    }
    
    // 验证方法（应该放在服务层）
    validate(): string[] {
        const errors: string[] = [];
        
        if (!this.trackingNumber) errors.push('追踪号码不能为空');
        if (!this.origin) errors.push('始发地不能为空');
        if (!this.destination) errors.push('目的地不能为空');
        if (this.weight <= 0) errors.push('重量必须大于0');
        if (!this.shipper.name) errors.push('发货人姓名不能为空');
        if (!this.recipient.name) errors.push('收货人姓名不能为空');
        
        return errors;
    }
    
    // 数据格式化方法（应该放在DTO或展示层）
    toJSON(): any {
        return {
            trackingNumber: this.trackingNumber,
            status: this.status,
            origin: this.origin,
            destination: this.destination,
            weight: this.weight,
            carrier: this.carrier,
            createdAt: this.createdAt.toISOString(),
            lastUpdated: this.lastUpdated.toISOString(),
            deliveredAt: this.deliveredAt?.toISOString()
        };
    }
    
    // 物流计算方法（应该放在专门的物流计算服务）
    calculateEstimatedTransitTime(): number {
        // 简化计算
        return 3; // 3天
    }
    
    // 通知方法（应该放在通知服务）
    getStatusMessage(): string {
        switch (this.status) {
            case 'created': return '包裹已创建';
            case 'in_transit': return '包裹运输中';
            case 'out_for_delivery': return '包裹派送中';
            case 'delivered': return '包裹已送达';
            case 'exception': return '包裹异常';
            default: return '状态未知';
        }
    }
    
    // 国际化方法（应该放在国际化服务）
    getLocalizedStatus(language: string): string {
        // 简化实现
        return this.getStatusMessage();
    }
    
    // 数据导出方法（应该放在导出服务）
    exportToCSV(): string {
        // 简化实现
        return `${this.trackingNumber},${this.status},${this.origin},${this.destination}`;
    }
}