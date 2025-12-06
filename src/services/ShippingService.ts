import { Shipment } from '../models/Shipment';

export class ShippingService {
    private shipments: Map<string, Shipment> = new Map();
    
    async createShipment(data: any): Promise<Shipment> {
        // 验证逻辑（与TrackingService中类似）
        if (!data.trackingNumber) {
            throw new Error('追踪号码不能为空');
        }
        
        // 重复的验证方法
        if (!this.isValidTrackingNumber(data.trackingNumber)) {
            throw new Error('无效的追踪号码格式');
        }
        
        if (!data.origin || !data.destination) {
            throw new Error('始发地和目的地不能为空');
        }
        
        if (data.weight <= 0) {
            throw new Error('重量必须大于0');
        }
        
        // 创建包裹
        const shipment = new Shipment();
        shipment.trackingNumber = data.trackingNumber;
        shipment.origin = data.origin;
        shipment.destination = data.destination;
        shipment.weight = data.weight;
        shipment.dimensions = data.dimensions;
        shipment.status = 'created';
        shipment.createdAt = new Date();
        shipment.lastUpdated = new Date();
        
        this.shipments.set(data.trackingNumber, shipment);
        
        return shipment;
    }
    
    // 重复的方法（与TrackingService中相同）
    isValidTrackingNumber(trackingNumber: string): boolean {
        return /^[A-Z]{3}\d{9}[A-Z]{2}$/.test(trackingNumber);
    }
    
    async cancelShipment(trackingNumber: string): Promise<boolean> {
        const shipment = this.shipments.get(trackingNumber);
        if (!shipment) {
            return false;
        }
        
        if (['in_transit', 'out_for_delivery', 'delivered'].includes(shipment.status)) {
            throw new Error('包裹已发出，无法取消');
        }
        
        shipment.status = 'cancelled';
        shipment.lastUpdated = new Date();
        
        return true;
    }
    
    // 与TrackingService中类似的验证逻辑
    validateAddress(address: any): string[] {
        const errors: string[] = [];
        
        if (!address.street) errors.push('街道不能为空');
        if (!address.city) errors.push('城市不能为空');
        if (!address.postalCode) errors.push('邮政编码不能为空');
        if (!address.country) errors.push('国家不能为空');
        
        if (address.postalCode && !/^\d{5,10}$/.test(address.postalCode)) {
            errors.push('邮政编码格式无效');
        }
        
        return errors;
    }
}