using System.Text.Json;
using PharmacyApi.Models;

namespace PharmacyApi.Services;

public class MedicineService : IMedicineService
{
    private readonly string _filePath;
    private List<Medicine> _medicines;
    private int _nextId;

    public MedicineService()
    {
        // Get the path to the Data folder
        var dataDirectory = Path.Combine(Directory.GetCurrentDirectory(), "Data");
        
        // Create Data folder if it doesn't exist
        if (!Directory.Exists(dataDirectory))
        {
            Directory.CreateDirectory(dataDirectory);
            Console.WriteLine($"Created Data directory at: {dataDirectory}");
        }
            
        _filePath = Path.Combine(dataDirectory, "medicines.json");
        _medicines = new List<Medicine>();
        _nextId = 1;
        
        // Initialize data
        InitializeData().Wait();
        
        Console.WriteLine($"MedicineService initialized. File path: {_filePath}");
    }

    private async Task InitializeData()
    {
        try
        {
            if (File.Exists(_filePath))
            {
                // Load existing data
                var json = await File.ReadAllTextAsync(_filePath);
                if (!string.IsNullOrWhiteSpace(json))
                {
                    var readOptions = new JsonSerializerOptions
                    {
                        PropertyNameCaseInsensitive = true
                    };

                    _medicines = JsonSerializer.Deserialize<List<Medicine>>(json, readOptions) ?? new List<Medicine>();
                    _nextId = _medicines.Any() ? _medicines.Max(m => m.Id) + 1 : 1;
                    Console.WriteLine($"Loaded {_medicines.Count} medicines from existing file.");
                }
                else
                {
                    // File is empty, seed with sample data
                    _medicines = GetSampleMedicines();
                    _nextId = _medicines.Max(m => m.Id) + 1;
                    await SaveToFileAsync();
                    Console.WriteLine("File was empty. Created sample medicines.");
                }
            }
            else
            {
                // File doesn't exist, create it with sample data
                Console.WriteLine("medicines.json not found. Creating with sample data...");
                _medicines = GetSampleMedicines();
                _nextId = _medicines.Max(m => m.Id) + 1;
                await SaveToFileAsync();
                Console.WriteLine($"Created medicines.json with {_medicines.Count} sample medicines.");
            }
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error initializing data: {ex.Message}");
            // Fallback to sample data in memory
            _medicines = GetSampleMedicines();
            _nextId = _medicines.Max(m => m.Id) + 1;
        }
    }

    private List<Medicine> GetSampleMedicines()
    {
        return new List<Medicine>
        {
            new Medicine
            {
                Id = 1,
                FullName = "Paracetamol 500mg",
                Notes = "Fever reducer and pain reliever. Take 1-2 tablets every 4-6 hours.",
                ExpiryDate = DateTime.Now.AddDays(15),
                Quantity = 5,
                Price = 2.99m,
                Brand = "HealthPharm"
            },
            new Medicine
            {
                Id = 2,
                FullName = "Amoxicillin 250mg",
                Notes = "Antibiotic. Complete full course as prescribed.",
                ExpiryDate = DateTime.Now.AddDays(45),
                Quantity = 50,
                Price = 12.50m,
                Brand = "MediCare"
            },
            new Medicine
            {
                Id = 3,
                FullName = "Loratadine 10mg",
                Notes = "Allergy relief. Once daily.",
                ExpiryDate = DateTime.Now.AddDays(90),
                Quantity = 8,
                Price = 8.75m,
                Brand = "AllerFree"
            },
            new Medicine
            {
                Id = 4,
                FullName = "Ibuprofen 400mg",
                Notes = "Anti-inflammatory. Take with food.",
                ExpiryDate = DateTime.Now.AddDays(10),
                Quantity = 25,
                Price = 4.99m,
                Brand = "PainAway"
            },
            new Medicine
            {
                Id = 5,
                FullName = "Omeprazole 20mg",
                Notes = "Acid reducer. Take before breakfast.",
                ExpiryDate = DateTime.Now.AddDays(120),
                Quantity = 3,
                Price = 15.99m,
                Brand = "GastroCare"
            }
        };
    }

    public async Task<List<Medicine>> GetAllMedicinesAsync()
    {
        return await Task.FromResult(_medicines.OrderBy(m => m.FullName).ToList());
    }

    public async Task<Medicine?> GetMedicineByIdAsync(int id)
    {
        return await Task.FromResult(_medicines.FirstOrDefault(m => m.Id == id));
    }

    public async Task<Medicine> AddMedicineAsync(Medicine medicine)
    {
        medicine.Id = _nextId++;
        _medicines.Add(medicine);
        await SaveToFileAsync();
        Console.WriteLine($"Added new medicine: {medicine.FullName} with ID: {medicine.Id}");
        return medicine;
    }

    public async Task<List<Medicine>> SearchMedicinesByNameAsync(string name)
    {
        if (string.IsNullOrWhiteSpace(name))
            return await GetAllMedicinesAsync();
            
        return await Task.FromResult(_medicines
            .Where(m => m.FullName.Contains(name, StringComparison.OrdinalIgnoreCase))
            .OrderBy(m => m.FullName)
            .ToList());
    }

    public async Task SaveChangesAsync()
    {
        await SaveToFileAsync();
    }

    private async Task SaveToFileAsync()
    {
        try
        {
            var options = new JsonSerializerOptions 
            { 
                WriteIndented = true,
                PropertyNamingPolicy = JsonNamingPolicy.CamelCase
            };
            
            var json = JsonSerializer.Serialize(_medicines, options);
            await File.WriteAllTextAsync(_filePath, json);
            Console.WriteLine($"Successfully saved {_medicines.Count} medicines to {_filePath}");
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error saving to file: {ex.Message}");
            throw;
        }
    }
}