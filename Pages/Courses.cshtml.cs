using Microsoft.AspNetCore.Mvc.RazorPages;
using MyRazorApp.Data;
using MyRazorApp.Models;
using SQLitePCL;

namespace MyRazorApp.Pages;

public class CoursesModel : PageModel
{
    private readonly CollegeContext _context;
    public CoursesModel(CollegeContext Context)
    {
        _context = Context; 
    }
    public List<Course> Courses { get; set; } = new();
    public void OnGet()
    {
        Courses = _context.Courses.ToList();
    }
}