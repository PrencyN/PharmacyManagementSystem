using Microsoft.AspNetCore.Mvc;
using PharmacyApi.Models;
using PharmacyApi.Services;

namespace PharmacyApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class MedicinesController : ControllerBase
{
    private readonly IMedicineService _medicineService;

    public MedicinesController(IMedicineService medicineService)
    {
        _medicineService = medicineService;
    }

    [HttpGet]
    public async Task<ActionResult<List<Medicine>>> GetAllMedicines()
    {
        var medicines = await _medicineService.GetAllMedicinesAsync();
        return Ok(medicines);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Medicine>> GetMedicineById(int id)
    {
        var medicine = await _medicineService.GetMedicineByIdAsync(id);
        if (medicine == null)
            return NotFound();
        return Ok(medicine);
    }

    [HttpPost]
    public async Task<ActionResult<Medicine>> AddMedicine(Medicine medicine)
    {
        var newMedicine = await _medicineService.AddMedicineAsync(medicine);
        return CreatedAtAction(nameof(GetMedicineById), new { id = newMedicine.Id }, newMedicine);
    }

    [HttpGet("search")]
    public async Task<ActionResult<List<Medicine>>> SearchMedicines([FromQuery] string name)
    {
        var medicines = await _medicineService.SearchMedicinesByNameAsync(name);
        return Ok(medicines);
    }
}