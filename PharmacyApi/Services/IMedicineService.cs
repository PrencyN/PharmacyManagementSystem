using PharmacyApi.Models;

namespace PharmacyApi.Services;

public interface IMedicineService
{
    Task<List<Medicine>> GetAllMedicinesAsync();
    Task<Medicine?> GetMedicineByIdAsync(int id);
    Task<Medicine> AddMedicineAsync(Medicine medicine);
    Task<List<Medicine>> SearchMedicinesByNameAsync(string name);
    Task SaveChangesAsync();
}