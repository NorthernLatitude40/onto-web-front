// Vehicle API Service
// Provides wrapped API calls for vehicle-related endpoints using the configured axios instance
import service from "@/service/request";
import type { VehicleConfig } from '@/types/vehicle';

/**
 * Get all vehicle configs
 * @returns Promise with array of vehicle configs
 */
export const getVehicleConfigs = async (): Promise<VehicleConfig[]> => {
    const response = await service.get<VehicleConfig[]>('/vehicles/configs', {
        timeout: 30000 // 延长到 30 秒
    });
    console.log('Raw API Response:', JSON.stringify(response));
    // Filter out soft-deleted and inactive configurations
    const data = Array.isArray(response) ? response : (response?.data || []);
    return data.filter((config: any) => !config.is_deleted && config.is_active) as VehicleConfig[];
};

/**
 * Get a specific vehicle config by ID
 * @param id - The config ID to retrieve
 * @returns Promise with the vehicle config data
 */
export const getVehicleConfigById = async (id: string) => {
    const response = await service.get(`/vehicles/scrape/configs/${id}`, {
        timeout: 30000 // 延长到 30 秒
    });
    return response;
};

/**
 * Get a specific vehicle config by group ID
 * @param id - The group ID to retrieve
 * @returns Promise with the vehicle config data
 */
export const getVehicleConfigByGroupId = async (id: string) => {
    const response = await service.get(`/vehicles/scrape/select_configs/${id}`, {
        timeout: 30000 // 延长到 30 秒
    });
    // Filter out soft-deleted and inactive configurations
    const data = Array.isArray(response) ? response : (response?.data || []);
    return data.filter((config: any) => !config.is_deleted && config.is_active);
};

/**
 * Create a new vehicle config
 * @param data - The config data to create
 * @returns Promise with the created config
 */
export const createVehicleConfig = async (data: any) => {
    const response = await service.post(`/vehicles/configs`, data);
    return response.data;
};

/**
 * Update an existing vehicle config
 * @param id - The config ID to update
 * @param data - The updated config data
 * @returns Promise with the updated config
 */
export const updateVehicleConfig = async (id: string, data: any) => {
    const response = await service.put(`/vehicles/scrape/configs/${id}`, data);
    return response.data;
};

/**
 * Delete a vehicle config
 * @param id - The config ID to delete
 * @returns Promise with the delete result
 */
export const deleteVehicleConfig = async (id: string) => {
    const response = await service.delete(`/vehicles/scrape/configs/${id}`);
    return response;
};

/**
 * Execute a vehicle scraping task
 * @param configId - The config ID to execute
 * @param parsingRules - Optional custom parsing rules to override step-level rules
 * @returns Promise with the scrape result
 */
export const executeVehicleScrape = async (configId: string, parsingRules?: any[]) => {
    const payload = { config_id: configId };
    if (parsingRules && parsingRules.length > 0) {
        // @ts-ignore - parsing_rules is a dynamic property for the API
        payload.parsing_rules = parsingRules;
    }
    const response = await service.post(`/vehicles/scrape/execute`, payload);
    return response.data;
};

/**
 * Test connection for a vehicle config
 * @param configId - The config ID to test
 * @returns Promise with the connection test result
 */
export const testVehicleConnection = async (configId: string) => {
    const response = await service.post(`/vehicles/scrape/execute`, { config_id: configId });
    return response.data;
};

// 定義專案/群組介面
export interface Project {
    id: string | number;
    name: string;
    description?: string;
    created_at?: string;
}

// 1. 獲取車輛爬蟲專案/群組列表
export const getVehicleProjects = async () => {
    const response = await service.get<Project[]>('/scraper_projects/projects');
    return response;
};

// 2. 創建車輛爬蟲專案/群組
export const createVehicleProject = async (data: { name: string; description?: string }) => {
    const response = await service.post<Project>('/scraper_projects/projects', data);
    return response.data;
};

// 3. 更新車輛爬蟲專案/群組
export const updateVehicleProject = async (id: string | number, data: { name?: string; description?: string }) => {
    const response = await service.put<Project>(`/scraper_projects/projects/${id}`, data);
    return response.data;
};

// 4. 刪除車輛爬蟲專案/群組
export const deleteVehicleProject = async (id: string | number) => {
    const response = await service.delete(`/scraper_projects/projects/${id}`);
    return response.data;
};

// 5. 删除车辆爬虫分组
export const deleteVehicleGroup = async (groupName: string) => {
    const response = await service.delete(`/api/v1/scraper/groups/${encodeURIComponent(groupName)}`);
    return response.data;
};

// 6. 试抓预览 - 测试单步解析规则
export interface DryRunRequest {
    target_url: string;
    proxy?: string;
    timeout?: number;
    container_selector?: string;
    field_mappings: Array<{
        source_field: string;
        target_field: string;
        selector?: string;
        attr?: string;
    }>;
    limit?: number;
}

export interface PipelineStats {
    valid_count: number;
    rejected_count: number;
    duplicate_count: number;
}

export interface DryRunResponse {
    success: boolean;
    total_matched: number;
    preview_items: Array<Record<string, any>>;
    error?: string;
    pipeline_stats?: PipelineStats;
}

export const dryRunScrape = async (request: DryRunRequest): Promise<DryRunResponse> => {
    const response = await service.post<DryRunResponse>('/scraper/dry-run', request);
    return response.data;
};

